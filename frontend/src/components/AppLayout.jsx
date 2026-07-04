import Sidebar from "./Sidebar";

function AppLayout({ children }) {
  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <Sidebar />
      <main
        style={{
          flex: 1,
          background: "var(--bg-primary)",
          color: "var(--text-primary)",
          minHeight: "100vh",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {children}
      </main>
    </div>
  );
}

export default AppLayout;