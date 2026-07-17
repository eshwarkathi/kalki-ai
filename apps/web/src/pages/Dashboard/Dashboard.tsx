import DashboardLayout from "../../components/layout/DashboardLayout";
import DashboardHeader from "../../components/dashboard/DashboardHeader";
import DashboardStats from "../../components/dashboard/DashboardStats";
import QuickActions from "../../components/dashboard/QuickActions";
import ActivityList from "../../components/dashboard/ActivityList";

function Dashboard() {
  return (
    <DashboardLayout>
      <DashboardHeader />

      <DashboardStats />

      <QuickActions />

      <ActivityList />
    </DashboardLayout>
  );
}

export default Dashboard;