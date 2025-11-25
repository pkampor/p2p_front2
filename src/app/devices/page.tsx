import { api } from "@/api/server";
import AuthenticatedLayout from "@/components/AuthenticatedLayout";
import DevicesPageContent from "@/components/DevicesPageContent";

export default async function DevicesPage() {
  const devices = await api.devices.getDevices();
  const profiles = await api.profiles.getProfiles();
  const requisites = await api.requisites.getRequisites();

  return (
    <AuthenticatedLayout>
      <DevicesPageContent
        devices={devices}
        profiles={profiles}
        requisites={requisites}
      />
    </AuthenticatedLayout>
  );
}
