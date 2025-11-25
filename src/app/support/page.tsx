import AuthenticatedLayout from "@/components/AuthenticatedLayout";
import PagePlaceholder from "@/components/PagePlaceholder";

export default async function SupportPage() {
  return (
    <AuthenticatedLayout>
      <PagePlaceholder
        title="Support"
        icon="🆘"
        description="Get help and support for your account. Contact customer service and view FAQs."
      />
    </AuthenticatedLayout>
  );
}
