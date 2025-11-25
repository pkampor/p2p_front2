import { api } from "@/api/server";
import AuthenticatedLayout from "@/components/AuthenticatedLayout";
import RequisitesPageContent from "@/components/RequisitesPageContent";

export default async function RequisitesPage() {
  const requisites = await api.requisites.getRequisites();
  const profiles = await api.profiles.getProfiles();

  return (
    <AuthenticatedLayout>
      <RequisitesPageContent requisites={requisites} profiles={profiles} />
    </AuthenticatedLayout>
  );
}
