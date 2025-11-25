import { API_ENDPOINTS } from "@/constants";
import {
  Requisite,
  RequisiteFormData
} from "@/types/requisites";
import { clientFetcher } from "./clientFetcher";

export const requisiteService = {
  getRequisite: async (id: number): Promise<Requisite | null> => {
    try {
      const res = await clientFetcher(
        API_ENDPOINTS.REQUISITES.DETAIL.replace(":id", id.toString())
      );
      const data = await res.json();

      return data;
    } catch (error) {
      console.error(`Error fetching requisite ${id}:`, error);
      return null;
    }
  },

  createRequisite: async (
    requisiteData: RequisiteFormData
  ): Promise<Requisite> => {
    const res = await clientFetcher(API_ENDPOINTS.REQUISITES.LIST, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(requisiteData),
    });

    if (!res.ok) {
      const error = await res.json();
      throw new Error(error.message || "Failed to create requisite");
    }

    return res.json();
  },

  updateRequisite: async (
    id: number,
    requisiteData: RequisiteFormData
  ): Promise<Requisite> => {
    const res = await clientFetcher(
      API_ENDPOINTS.REQUISITES.DETAIL.replace(":id", id.toString()),
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(requisiteData),
      }
    );

    if (!res.ok) {
      const error = await res.json();
      throw new Error(error.message || "Failed to update requisite");
    }

    return res.json();
  },

  deleteRequisite: async (id: number): Promise<void> => {
    const res = await clientFetcher(
      API_ENDPOINTS.REQUISITES.DETAIL.replace(":id", id.toString()),
      {
        method: "DELETE",
      }
    );

    if (!res.ok) {
      const error = await res.json();
      throw new Error(error.message || "Failed to delete requisite");
    }
  },

  updateRequisiteStatus: async (
    id: number,
    status: boolean
  ): Promise<Requisite> => {
    const res = await clientFetcher(
      API_ENDPOINTS.REQUISITES.DETAIL.replace(":id", id.toString()),
      {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status }),
      }
    );

    if (!res.ok) {
      const error = await res.json();
      throw new Error(error.message || "Failed to update requisite status");
    }

    return res.json();
  },
};
