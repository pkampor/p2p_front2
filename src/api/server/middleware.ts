import { cookies } from "next/headers";

export async function getAuthHeaders(): Promise<any> {
  const accessToken = (await cookies()).get("access_token")?.value;

  if (accessToken) {
    return {
      Authorization: `Bearer ${accessToken}`,
    };
  }

  return {};
}
