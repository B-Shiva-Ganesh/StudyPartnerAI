import AppLayout from "../layouts/AppLayout";
import DashboardStats from "../components/dashboard/DashboardStats";
import RecentDocuments from "../components/dashboard/RecentDocuments";
import WelcomeCard from "../components/dashboard/WelcomeCard";
import UploadCard from "../components/dashboard/UploadCard";
import QuickActions from "../components/dashboard/QuickActions";

export default function Dashboard() {
  return (
    <AppLayout>
      <WelcomeCard />

      <DashboardStats />

      <div className="dashboard-row">
        <UploadCard />
        <QuickActions />
      </div>

      <RecentDocuments />
    </AppLayout>
  );
}
