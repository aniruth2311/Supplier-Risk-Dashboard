import { useEffect, useState } from "react";
import api from "../services/api";
import DashboardLayout from "../layouts/DashboardLayout";

import RiskChart from "../components/charts/RiskChart";
import CategoryChart from "../components/charts/CategoryChart";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

function Dashboard() {
  const [stats, setStats] = useState({
  total_suppliers: 0,
  total_users: 0,
  active_contracts: 0,

  high_risk: 0,
  medium_risk: 0,
  low_risk: 0,

  country_distribution: [],

  // New Phase 18 Data
  recent_suppliers: [],
  recent_users: [],
  recent_logs: [],
  high_risk_suppliers: [],
});

  const [suppliers, setSuppliers] = useState([]);
  const [logs, setLogs] = useState([]);

  const loadDashboardStats = async () => {
    try {
      const response = await api.get("dashboard-stats/");
      setStats(response.data);
    } catch (error) {
      console.error(
        "Error loading dashboard stats:",
        error
      );
    }
  };

  const loadSuppliers = async () => {
    try {
      const response = await api.get("suppliers/");
      setSuppliers(response.data);
    } catch (error) {
      console.error(
        "Error loading suppliers:",
        error
      );
    }
  };

  const loadRecentLogs = async () => {
    try {
      const response = await api.get("audit-logs/");
      setLogs(response.data.slice(0, 10));
    } catch (error) {
      console.error(
        "Error loading logs:",
        error
      );
    }
  };

  useEffect(() => {
    loadDashboardStats();
    loadSuppliers();
    loadRecentLogs();
  }, []);

  const cardStyle = {
    background: "rgba(255,255,255,0.08)",
    backdropFilter: "blur(12px)",
    padding: "25px",
    borderRadius: "15px",
    width: "240px",
    height: "140px",
    boxShadow:
      "0px 8px 20px rgba(0,0,0,0.3)",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
  };

  const topRiskSuppliers = [...suppliers]
    .sort(
      (a, b) =>
        Number(b.risk_score) -
        Number(a.risk_score)
    )
    .slice(0, 5);

  return (
    <DashboardLayout>
      <h1
        style={{
          color: "white",
          marginBottom: "30px",
          fontSize: "42px",
          fontWeight: "700",
        }}
      >
        Supplier Risk Dashboard
      </h1>

      {/* Main Stats */}
      <div
        style={{
          display: "flex",
          gap: "25px",
          flexWrap: "wrap",
          marginBottom: "30px",
        }}
      >
        <div style={cardStyle}>
          <h3
            style={{
              color: "#38bdf8",
              marginBottom: "10px",
            }}
          >
            Total Suppliers
          </h3>

          <h1
            style={{
              color: "white",
              fontSize: "34px",
              margin: 0,
            }}
          >
            {stats.total_suppliers}
          </h1>
        </div>

        <div style={cardStyle}>
          <h3
            style={{
              color: "#22c55e",
              marginBottom: "10px",
            }}
          >
            Total Users
          </h3>

          <h1
            style={{
              color: "white",
              fontSize: "34px",
              margin: 0,
            }}
          >
            {stats.total_users}
          </h1>
        </div>

        <div style={cardStyle}>
          <h3
            style={{
              color: "#f59e0b",
              marginBottom: "10px",
            }}
          >
            Active Contracts
          </h3>

          <h1
            style={{
              color: "white",
              fontSize: "34px",
              margin: 0,
            }}
          >
            {stats.active_contracts}
          </h1>
        </div>
      </div>

      {/* Risk Cards */}
      <div
        style={{
          display: "flex",
          gap: "25px",
          flexWrap: "wrap",
          marginBottom: "35px",
        }}
      >
        <div style={cardStyle}>
          <h3 style={{ color: "#ef4444" }}>
            High Risk
          </h3>

          <h1
            style={{
              color: "#ef4444",
              fontSize: "34px",
            }}
          >
            {stats.high_risk}
          </h1>
        </div>

        <div style={cardStyle}>
          <h3 style={{ color: "#f59e0b" }}>
            Medium Risk
          </h3>

          <h1
            style={{
              color: "#f59e0b",
              fontSize: "34px",
            }}
          >
            {stats.medium_risk}
          </h1>
        </div>

        <div style={cardStyle}>
          <h3 style={{ color: "#22c55e" }}>
            Low Risk
          </h3>

          <h1
            style={{
              color: "#22c55e",
              fontSize: "34px",
            }}
          >
            {stats.low_risk}
          </h1>
        </div>
      </div>

      {/* Charts */}
<div
  style={{
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(500px, 1fr))",
    gap: "30px",
    marginBottom: "35px",
  }}
>
  <div
    style={{
      background: "rgba(255,255,255,0.08)",
      backdropFilter: "blur(12px)",
      padding: "20px",
      borderRadius: "18px",
      boxShadow:
        "0px 8px 25px rgba(0,0,0,0.35)",
      minHeight: "430px",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
    }}
  >
    <h2
      style={{
        color: "white",
        textAlign: "center",
        marginBottom: "20px",
      }}
    >
      Risk Distribution
    </h2>

    <RiskChart suppliers={suppliers} />
  </div>

  <div
    style={{
      background: "rgba(255,255,255,0.08)",
      backdropFilter: "blur(12px)",
      padding: "20px",
      borderRadius: "18px",
      boxShadow:
        "0px 8px 25px rgba(0,0,0,0.35)",
      minHeight: "430px",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
    }}
  >
    <h2
      style={{
        color: "white",
        textAlign: "center",
        marginBottom: "20px",
      }}
    >
      Supplier Categories
    </h2>

    <CategoryChart suppliers={suppliers} />
  </div>
</div>

      {/* Country Distribution */}
      <div
  style={{
    background: "rgba(255,255,255,0.08)",
    backdropFilter: "blur(12px)",
    padding: "25px",
    borderRadius: "18px",
    boxShadow:
      "0px 8px 25px rgba(0,0,0,0.35)",
    width: "100%",
  }}
>
        <h2
          style={{
            color: "white",
            textAlign: "center",
            marginBottom: "20px",
          }}
        >
          Supplier Country Distribution
        </h2>

        <div
          style={{
            width: "100%",
            height: "350px",
          }}
        >
          <ResponsiveContainer>
            <BarChart
              data={stats.country_distribution}
            >
              <CartesianGrid strokeDasharray="3 3" />

              <XAxis dataKey="country" />

              <YAxis />

              <Tooltip />

              <Legend />

              <Bar
                dataKey="count"
                fill="#38bdf8"
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Top Risk Suppliers */}
      {/* Top Risk Suppliers */}
<div
  style={{
    background: "rgba(255,255,255,0.08)",
    backdropFilter: "blur(12px)",
    padding: "25px",
    borderRadius: "18px",
    marginTop: "50px",
    marginBottom: "35px",
    boxShadow:
      "0px 8px 25px rgba(0,0,0,0.35)",
  }}
>
        <h2
  style={{
    color: "white",
    textAlign: "center",
    marginBottom: "25px",
  }}
>
  Top Risk Suppliers
</h2>

        <table
  style={{
    width: "95%",
    margin: "0 auto",
    color: "white",
    borderCollapse: "collapse",
    textAlign: "center",
  }}
>
          <thead>
            <tr>
              <th style={{ padding: "15px" }}>
                Supplier
              </th>

              <th style={{ padding: "15px" }}>
                Country
              </th>

              <th style={{ padding: "15px" }}>
                Risk Score
              </th>

              <th style={{ padding: "15px" }}>
                Risk Level
              </th>
            </tr>
          </thead>

          <tbody>
            {topRiskSuppliers.map(
              (supplier) => (
                <tr
                  key={supplier.id}
                  style={{
                    borderTop:
                      "1px solid rgba(255,255,255,0.08)",
                  }}
                >
                  <td style={{ padding: "15px" }}>
                    {supplier.supplier_name}
                  </td>

                  <td style={{ padding: "15px" }}>
                    {supplier.country}
                  </td>

                  <td
                    style={{
                      padding: "15px",
                      fontWeight: "bold",
                    }}
                  >
                    {supplier.risk_score}
                  </td>

                  <td
                    style={{
                      padding: "15px",
                      fontWeight: "bold",
                      color:
                        supplier.risk_level ===
                        "High"
                          ? "#ef4444"
                          : supplier.risk_level ===
                            "Medium"
                          ? "#f59e0b"
                          : "#22c55e",
                    }}
                  >
                    {supplier.risk_level}
                  </td>
                </tr>
              )
            )}
          </tbody>
        </table>
      </div>

      {/* Recent Activity */}
      <div
        style={{
          background: "rgba(255,255,255,0.08)",
          backdropFilter: "blur(12px)",
          padding: "25px",
          borderRadius: "18px",
          boxShadow:
            "0px 8px 25px rgba(0,0,0,0.35)",
        }}
      >
        <h2
          style={{
            color: "white",
            marginBottom: "20px",
          }}
        >
          Recent Activity
        </h2>

        {logs.length > 0 ? (
          logs.map((log) => (
            <div
              key={log.id}
              style={{
                padding: "12px",
                borderBottom:
                  "1px solid rgba(255,255,255,0.08)",
                color: "#e2e8f0",
              }}
            >
              <strong>
                {log.action}
              </strong>

              <br />

              <small>
                {new Date(
                  log.created_at
                ).toLocaleString()}
              </small>
            </div>
          ))
        ) : (
          <p
            style={{
              color: "#cbd5e1",
            }}
          >
            No Recent Activity
          </p>
        )}
      </div>
    </DashboardLayout>
  );
}

export default Dashboard;