import { api } from "@/api/server";
import AuthenticatedLayout from "@/components/AuthenticatedLayout";
import DisputesPageContent from "@/components/DisputesPageContent";
import { DealFilters } from "@/types/deals";

interface DisputesPageProps {
  searchParams: DealFilters;
}

export default async function DisputesPage({
  searchParams,
}: DisputesPageProps) {
  const params = (await searchParams) || {};

  const disputes = await api.disputes.getDisputes(params);
  const stats = await api.disputes.getDisputeStats();

  return (
    <AuthenticatedLayout>
      <DisputesPageContent
        disputes={disputes}
        stats={stats}
        searchParams={params}
      />
    </AuthenticatedLayout>
  );
}
