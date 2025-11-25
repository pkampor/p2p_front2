import AuthenticatedLayout from "@/components/AuthenticatedLayout";
import FinancePageContent from "@/components/FinancePageContent/FinancePageContent";
import { api } from "@/api/server";

export default async function FinancePage() {
  const { user } = await api.auth.getMe();
  
  if (!user) {
    throw new Error("User not authenticated");
  }

  const financeData = await api.finance.getUserFinanceData(user);

  return (
    <AuthenticatedLayout>
      <FinancePageContent financeData={financeData} user={user} />
    </AuthenticatedLayout>
  );
}
