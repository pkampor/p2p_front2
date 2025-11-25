import { api } from "@/api/server";
import AuthenticatedLayout from "@/components/AuthenticatedLayout";
import DealsPageContent from "@/components/DealsPageContent";
import { DealFilters } from "@/types/deals";

interface DealsPageProps {
  searchParams: DealFilters;
}

export default async function DealsPage({ searchParams }: DealsPageProps) {
  const params = (await searchParams) || {};

  const deals = await api.deals.getDeals(params);

  return (
    <AuthenticatedLayout>
      <DealsPageContent deals={deals} searchParams={params} />
    </AuthenticatedLayout>
  );
}
