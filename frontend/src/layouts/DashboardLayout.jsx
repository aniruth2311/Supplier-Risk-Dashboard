import Sidebar from "../components/Sidebar";

function DashboardLayout({ children }) {
  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        background:
          "linear-gradient(135deg,#050816,#0f172a,#111827,#1e293b)",
        backgroundSize: "400% 400%",
      }}
    >
      <Sidebar />

      <div
        style={{
          flex: 1,
          padding: "40px",
          overflowY: "auto",
        }}
      >
        {children}
      </div>
    </div>
  );
}

export default DashboardLayout;