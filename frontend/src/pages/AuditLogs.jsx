import { useEffect, useState } from "react";
import api from "../services/api";
import DashboardLayout from "../layouts/DashboardLayout";

function AuditLogs() {
  const [logs, setLogs] = useState([]);

  const loadLogs = async () => {
    try {
      const response = await api.get("audit-logs/");
      setLogs(response.data);
    } catch (error) {
      console.error("Error loading audit logs:", error);
    }
  };

  useEffect(() => {
    let isMounted = true;

    const fetchData = async () => {
      if (isMounted) {
        await loadLogs();
      }
    };

    fetchData();

    const interval = setInterval(fetchData, 5000);

    return () => {
      isMounted = false;
      clearInterval(interval);
    };
  }, []);

  return (
    <DashboardLayout>
      <h1
        style={{
          color: "white",
          marginBottom: "35px",
          fontSize: "42px",
          fontWeight: "700",
        }}
      >
        Audit Logs
      </h1>

      <table
        style={{
          width: "100%",
          color: "white",
          background: "rgba(255,255,255,0.08)",
          backdropFilter: "blur(12px)",
          borderCollapse: "collapse",
          borderRadius: "18px",
          overflow: "hidden",
          boxShadow: "0px 8px 25px rgba(0,0,0,0.35)",
        }}
      >
        <thead>
          <tr
            style={{
              background: "rgba(255,255,255,0.08)",
              textAlign: "center",
            }}
          >
            <th
              style={{
                padding: "15px",
                minWidth: "80px",
              }}
            >
              ID
            </th>

            <th
              style={{
                minWidth: "100px",
              }}
            >
              User ID
            </th>

            <th
              style={{
                minWidth: "500px",
              }}
            >
              Action
            </th>

            <th
              style={{
                minWidth: "220px",
              }}
            >
              Timestamp
            </th>
          </tr>
        </thead>

        <tbody>
          {logs.length > 0 ? (
            logs.map((log) => (
              <tr
                key={log.id}
                style={{
                  textAlign: "center",
                  borderTop:
                    "1px solid rgba(255,255,255,0.08)",
                }}
              >
                <td
                  style={{
                    padding: "15px",
                  }}
                >
                  {log.id}
                </td>

                <td>{log.user_id}</td>

                <td
                  style={{
                    textAlign: "left",
                    paddingLeft: "20px",
                    fontWeight: "500",
                  }}
                >
                  {log.action}
                </td>

                <td>
                  {new Date(
                    log.created_at
                  ).toLocaleString()}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan="4"
                style={{
                  padding: "25px",
                  textAlign: "center",
                }}
              >
                No Audit Logs Found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </DashboardLayout>
  );
}

export default AuditLogs;