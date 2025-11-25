import { authService } from "./auth";
import Cookies from "js-cookie";

export interface FetchOptions extends RequestInit {
  skipAuth?: boolean;
  retry?: boolean;
}

const getAuthHeaders = async (): Promise<HeadersInit> => {
  const accessToken = await Cookies.get("access_token");
  const headers: HeadersInit = {};

  if (accessToken) {
    headers["Authorization"] = `Bearer ${accessToken}`;
  }

  return headers;
};

/**
 * Enhanced fetch utility that automatically applies authentication headers
 * and handles token refresh when necessary
 */
export async function clientFetcher(
  url: string,
  options: FetchOptions = {}
): Promise<Response> {
  // Determine if we should add auth headers
  const shouldAddAuth = !options.skipAuth;

  // Prepare headers
  let headers: HeadersInit = {
    ...(options.headers || {}),
  };

  // Add auth headers if needed
  if (shouldAddAuth) {
    const authHeaders = await getAuthHeaders();
    headers = {
      ...headers,
      ...authHeaders,
    };
  }

  // Execute the fetch request
  const response = await fetch(url, {
    ...options,
    headers,
    credentials: options.credentials || "include",
    cache: options.cache || "no-store",
    next: { revalidate: 0 },
  });

  // If unauthorized and this is not already a retry, try to refresh token and retry
  if (response.status === 401 && !options.retry && shouldAddAuth) {
    const refreshResult = await authService.refreshToken();

    if (refreshResult.success) {
      // Retry the request with the new token
      return clientFetcher(url, {
        ...options,
        retry: true,
      });
    }
  }

  return response;
}

/**
 * Type-safe fetch utility that automatically parses the JSON response
 */
export async function fetchJson<T = any>(
  url: string,
  options: FetchOptions = {}
): Promise<T> {
  const response = await clientFetcher(url, options);

  // If the request failed, throw an error
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(
      errorData.message || `Request failed with status ${response.status}`
    );
  }

  return response.json();
}
