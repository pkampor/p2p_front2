import { api } from "@/api/server";
import AuthenticatedLayout from "@/components/AuthenticatedLayout";
import ProfilesPageContent from "@/components/ProfilesPageContent";

export default async function ProfilesPage() {
  const profiles = await api.profiles.getProfiles();
  const banks = await api.profiles.getBanks();

  return (
    <AuthenticatedLayout>
      <ProfilesPageContent profiles={profiles} banks={banks} />
    </AuthenticatedLayout>
  );
}
