import { api } from "@/api/server";
import AuthenticatedLayout from "@/components/AuthenticatedLayout";
import DealDetail from "@/components/DealDetail";
import { notFound } from "next/navigation";

interface DealDetailPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function DealDetailPage({ params }: DealDetailPageProps) {
  try {
    const { id } = await params;
    const deal = await api.deals.getDeal(id);

    return (
      <AuthenticatedLayout>
        {deal && <DealDetail deal={deal} />}
        {!deal && notFound()}
      </AuthenticatedLayout>
    );
  } catch (error) {
    notFound();
  }
}
