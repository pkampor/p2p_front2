import { API_ENDPOINTS } from "@/constants";
import { Profile, ProfileFormData } from "@/types/profiles";
import { clientFetcher } from "./clientFetcher";

export const profileService = {
  createProfile: async (profileData: ProfileFormData): Promise<Profile> => {
    const res = await clientFetcher(API_ENDPOINTS.PROFILES.LIST, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(profileData),
    });

    if (!res.ok) {
      const error = await res.json();
      throw new Error(error.message || "Failed to create profile");
    }

    return res.json();
  },

  updateProfile: async (
    id: number,
    profileData: ProfileFormData
  ): Promise<Profile> => {
    const res = await clientFetcher(
      API_ENDPOINTS.PROFILES.DETAIL.replace(":id", id.toString()),
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(profileData),
      }
    );

    if (!res.ok) {
      const error = await res.json();
      throw new Error(error.message || "Failed to update profile");
    }

    return res.json();
  },

  deleteProfile: async (id: number): Promise<void> => {
    const res = await clientFetcher(
      API_ENDPOINTS.PROFILES.DETAIL.replace(":id", id.toString()),
      {
        method: "DELETE",
      }
    );

    if (!res.ok) {
      const error = await res.json();
      throw new Error(error.message || "Failed to delete profile");
    }
  },
};
