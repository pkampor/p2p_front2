import AuthenticatedLayout from "@/components/AuthenticatedLayout";
import PagePlaceholder from "@/components/PagePlaceholder";

export default async function MessagesPage() {
  return (
    <AuthenticatedLayout>
      <PagePlaceholder
        title="Messages"
        icon="💬"
        description="View and send messages to other users. Manage your conversations and notifications."
      />
    </AuthenticatedLayout>
  );
}
