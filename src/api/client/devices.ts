import { API_ENDPOINTS } from "@/constants";
import { clientFetcher } from "./clientFetcher";
import { Device, DeviceFormData, DeviceFilters } from "@/types/devices";

export const deviceService = {
  createDevice: async (deviceData: DeviceFormData): Promise<Device> => {
    const res = await clientFetcher(API_ENDPOINTS.DEVICES.LIST, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(deviceData),
    });

    if (!res.ok) {
      const error = await res.json();
      throw new Error(error.message || "Failed to create device");
    }

    return res.json();
  },

  deleteDevice: async (id: number): Promise<void> => {
    const res = await clientFetcher(
      API_ENDPOINTS.DEVICES.DETAIL.replace(":id", id.toString()),
      {
        method: "DELETE",
      }
    );

    if (!res.ok) {
      const error = await res.json();
      throw new Error(error.message || "Failed to delete device");
    }
  },

  updateDeviceStatus: async (id: number, status: boolean): Promise<Device> => {
    const res = await clientFetcher(
      API_ENDPOINTS.DEVICES.DETAIL.replace(":id", id.toString()),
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
      throw new Error(error.message || "Failed to update device status");
    }

    return res.json();
  },
};
