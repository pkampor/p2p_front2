import { api } from "@/api/server";
import AuthenticatedLayout from "@/components/AuthenticatedLayout";
import ReportsPageContent from "@/components/ReportsPageContent";
import { ReportFilters } from "@/types/reports";

interface ReportsPageProps {
  searchParams: ReportFilters;
}

export default async function ReportsPage({ searchParams }: ReportsPageProps) {
  const params = (await searchParams) || {};
  const reports = await api.reports.getReports(params);

  return (
    <AuthenticatedLayout>
      <ReportsPageContent reports={reports} />
    </AuthenticatedLayout>
  );
}
