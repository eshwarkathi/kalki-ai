import StatsCard from "./StatsCard";

function DashboardStats() {
  return (
    <div
      className="grid gap-6"
      style={{
        gridTemplateColumns: "repeat(auto-fit, minmax(220px,1fr))",
      }}
    >
      <StatsCard title="AI Chats" value="24" />
      <StatsCard title="Projects" value="8" />
      <StatsCard title="Agents" value="5" />
      <StatsCard title="Memory" value="128 MB" />
    </div>
  );
}

export default DashboardStats;