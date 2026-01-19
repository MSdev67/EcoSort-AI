import StatCard from "../components/cards/StatCard";

export default function Dashboard() {
  return (
    <>
      <h1>EcoSort AI Dashboard ✅</h1>
      <p>Real-time waste segregation intelligence</p>

      <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
        <StatCard title="Segregation Accuracy" value="92%" color="#22c55e" />
        <StatCard title="Alerts Today" value="7" color="#ef4444" />
        <StatCard title="Sites Monitored" value="18" color="#3b82f6" />
      </div>
    </>
  );
}
