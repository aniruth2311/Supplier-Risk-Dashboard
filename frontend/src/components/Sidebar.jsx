import { Link, useNavigate } from "react-router-dom";

function Sidebar() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.clear();

    navigate("/", {
      replace: true,
    });
  };

  const linkStyle = {
    color: "white",
    textDecoration: "none",
    padding: "12px",
    borderRadius: "10px",
    background: "#1e293b",
    textAlign: "center",
    transition: "0.3s",
  };

  return (
    <div
      style={{
        width: "260px",
        background:
          "linear-gradient(180deg, #000000, #111827, #1f2937)",
        color: "white",
        padding: "25px",
        boxShadow: "4px 0 15px rgba(0,0,0,0.4)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <div>
        <h2
          style={{
            textAlign: "center",
            marginBottom: "15px",
            color: "#38bdf8",
            fontWeight: "bold",
          }}
        >
          Vendor Risk Hub
        </h2>

        <div
          style={{
            marginBottom: "30px",
            textAlign: "center",
            color: "#cbd5e1",
            fontSize: "14px",
          }}
        >
          Logged in as
          <br />

          <strong
            style={{
              color: "#ffffff",
            }}
          >
            {user?.username || user?.name || "User"}
          </strong>

          <br />

          <span
            style={{
              color: "#38bdf8",
              fontSize: "12px",
            }}
          >
            {user?.role}
          </span>
        </div>

        <nav
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "15px",
          }}
        >
          <Link
            to="/dashboard"
            style={linkStyle}
          >
            📊 Dashboard
          </Link>

          <Link
            to="/suppliers"
            style={linkStyle}
          >
            🏢 Suppliers
          </Link>

          
          {localStorage.getItem("is_staff") === "true" && (
            <>
              <Link
                to="/users"
                style={linkStyle}
              >
                👥 Users
              </Link>

              <Link
                to="/audit-logs"
                style={linkStyle}
              >
                📜 Audit Logs
              </Link>
            </>
          )}
        </nav>
      </div>

      <button
        onClick={handleLogout}
        style={{
          background: "#ef4444",
          color: "white",
          border: "none",
          padding: "12px",
          borderRadius: "10px",
          cursor: "pointer",
          fontWeight: "bold",
          fontSize: "15px",
        }}
      >
        🚪 Logout
      </button>
    </div>
  );
}

export default Sidebar;