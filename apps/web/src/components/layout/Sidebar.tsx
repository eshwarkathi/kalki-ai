import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <aside
      style={{
        width: "250px",
        background: "#1f2937",
        color: "white",
        padding: "20px",
      }}
    >
      <h2>Kalki AI</h2>

      <hr />

      <nav
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "15px",
          marginTop: "20px",
        }}
      >
        <Link to="/">🏠 Home</Link>

        <Link to="/dashboard">📊 Dashboard</Link>

        <Link to="/chat">💬 Chat</Link>

        <Link to="/projects">📁 Projects</Link>

        <Link to="/settings">⚙ Settings</Link>
      </nav>
    </aside>
  );
}

export default Sidebar;