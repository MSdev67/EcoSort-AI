export default function StatCard({ title, value, color }) {
  return (
    <div
      style={{
        background: "white",
        padding: "20px",
        borderRadius: "14px",
        minWidth: "200px",
        boxShadow: "0 8px 20px rgba(0,0,0,0.06)",
        borderLeft: `6px solid ${color}`,
      }}
    >
      <h3 style={{ margin: "0 0 8px" }}>{title}</h3>
      <h1 style={{ margin: 0 }}>{value}</h1>
    </div>
  );
}
