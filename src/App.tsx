import { Routes, Route, Navigate } from "react-router-dom";
import { useAuthStore } from "@/stores/authStore";
import { Layout } from "@/components/layout/Layout";
import { LoginPage } from "@/pages/LoginPage";
import { DashboardPage } from "@/pages/DashboardPage";
import { HealthPage } from "@/pages/HealthPage";
import { UsersPage } from "@/pages/UsersPage";
import { DomainsPage } from "@/pages/DomainsPage";
import { TestPage } from "@/pages/TestPage";
import { MailboxesPage } from "@/pages/MailboxesPage";
import { QuotasPage } from "@/pages/QuotasPage";
import { TasksPage } from "@/pages/TasksPage";
import { ServerPage } from "@/pages/ServerPage";
import { MailQueuesPage } from "@/pages/MailQueuesPage";
import { MailRepositoriesPage } from "@/pages/MailRepositoriesPage";
import { AddressMappingsPage } from "@/pages/AddressMappingsPage";

function App() {
  const { isAuthenticated } = useAuthStore();

  if (!isAuthenticated) {
    return (
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    );
  }

  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/health" element={<HealthPage />} />
        <Route path="/users" element={<UsersPage />} />
        <Route path="/domains" element={<DomainsPage />} />
        <Route path="/mailboxes" element={<MailboxesPage />} />
        <Route path="/quotas" element={<QuotasPage />} />
        <Route path="/tasks" element={<TasksPage />} />
        <Route path="/server" element={<ServerPage />} />
        <Route path="/mail-queues" element={<MailQueuesPage />} />
        <Route path="/mail-repositories" element={<MailRepositoriesPage />} />
        <Route path="/address-mappings" element={<AddressMappingsPage />} />
        <Route path="/login" element={<Navigate to="/dashboard" replace />} />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </Layout>
  );
}

export default App;
