import AuthenticatedLayout from "@/components/AuthenticatedLayout";
import ReferralsPageContent from "@/components/ReferralsPageContent";
import { api } from "@/api/server";

export default async function ReferralsPage() {
  const { user } = await api.auth.getMe();
  
  if (!user) {
    throw new Error("User not authenticated");
  }

  const referralsData = await api.referrals.getAllReferralsData();

  return (
    <AuthenticatedLayout>
      <ReferralsPageContent data={referralsData} />
    </AuthenticatedLayout>
  );
}
