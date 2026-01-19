export default function KPICard({ title, value }) {
  return (
    <div style={{
      background: "#fff",
      padding: "20px",
      borderRadius: "8px",
      minWidth: "180px"
    }}>
      <h4>{title}</h4>
      <h2>{value}</h2>
    </div>
  );
}
