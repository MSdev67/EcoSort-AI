import { Link } from "react-router-dom";

const linkStyle = {
  display: "block",
  padding: "12px 16px",
  borderRadius: "8px",
  color: "white",
  marginBottom: "8px",
};

export default function Sidebar() {
  return (
    <aside
      style={{
        width: "220px",
        background: "#1f2937",
        padding: "20px",
        color: "white",
      }}
    >
      <Link to="/" style={linkStyle}>📊 Dashboard</Link>
      <Link to="/analytics" style={linkStyle}>📈 Analytics</Link>
      <Link to="/alerts" style={linkStyle}>🚨 Alerts</Link>
    </aside>
  );
}
