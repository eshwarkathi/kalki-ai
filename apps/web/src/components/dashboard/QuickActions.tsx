function QuickActions() {
  return (
    <div className="mt-10">
      <h2>Quick Actions</h2>

      <div
        style={{
          display: "flex",
          gap: "15px",
          marginTop: "15px",
          flexWrap: "wrap",
        }}
      >
        <button>+ New Chat</button>

        <button>+ New Project</button>

        <button>+ Create Agent</button>
      </div>
    </div>
  );
}

export default QuickActions;