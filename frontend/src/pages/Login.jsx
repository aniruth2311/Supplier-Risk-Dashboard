import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function Login() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    setLoading(true);
    setErrorMessage("");

    try {
      const response = await api.post("auth/login/", {
        username,
        password,
      });

      console.log(
        JSON.stringify(response.data, null, 2)
      );

      // Clear previous session
      localStorage.clear();
      sessionStorage.clear();

      // Save login details
      localStorage.setItem(
        "user",
        JSON.stringify({
          username: response.data.username,
          is_staff: response.data.is_staff,
        })
      );

      localStorage.setItem(
        "is_staff",
        String(response.data.is_staff)
      );

      // Dummy token (required by existing API interceptor)
      localStorage.setItem(
        "token",
        "logged_in"
      );

      navigate("/dashboard", {
        replace: true,
      });

    } catch (error) {
      console.error(error);
      setErrorMessage(
        "Invalid Username or Password"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        background:
          "linear-gradient(135deg,#020617,#0f172a,#111827)",
      }}
    >
      {/* LEFT SECTION */}

      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          color: "white",
        }}
      >
        <h1
          style={{
            fontSize: "56px",
            marginBottom: "20px",
          }}
        >
          Vendor Risk Intelligence
        </h1>

        <p
          style={{
            fontSize: "22px",
            color: "#94a3b8",
            maxWidth: "600px",
            lineHeight: "1.7",
          }}
        >
          Monitor suppliers, analyze risks,
          track contracts and build a smarter
          supply chain with real-time insights.
        </p>

        <div
          style={{
            marginTop: "50px",
            display: "flex",
            flexDirection: "column",
            gap: "20px",
            fontSize: "18px",
          }}
        >
          <div>📊 Risk Analytics Dashboard</div>
          <div>🌍 Global Supplier Visibility</div>
          <div>📦 Contract Monitoring</div>
          <div>🤖 AI Risk Prediction</div>

        </div>
      </div>

      {/* RIGHT SECTION */}

      <div
        style={{
          width: "450px",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          padding: "40px",
        }}
      >
        <form
          onSubmit={handleLogin}
          style={{
            width: "100%",
            background:
              "rgba(255,255,255,0.08)",
            backdropFilter: "blur(18px)",
            padding: "40px",
            borderRadius: "20px",
            boxShadow:
              "0px 10px 30px rgba(0,0,0,0.4)",
          }}
        >
          <h2
            style={{
              color: "white",
              textAlign: "center",
              marginBottom: "30px",
            }}
          >
            Welcome Back
          </h2>

          {errorMessage && (
            <div
              style={{
                background: "#ef4444",
                color: "white",
                padding: "10px",
                borderRadius: "8px",
                marginBottom: "15px",
                textAlign: "center",
              }}
            >
              {errorMessage}
            </div>
          )}

          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) =>
              setUsername(e.target.value)
            }
            required
            style={{
              width: "100%",
              padding: "14px",
              marginBottom: "15px",
              borderRadius: "10px",
              border: "none",
              boxSizing: "border-box",
            }}
          />

          <div
            style={{
              position: "relative",
              marginBottom: "15px",
            }}
          >
            <input
              type={
                showPassword
                  ? "text"
                  : "password"
              }
              placeholder="Password"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
              required
              style={{
                width: "100%",
                padding: "14px",
                borderRadius: "10px",
                border: "none",
                boxSizing: "border-box",
              }}
            />

            <button
              type="button"
              onClick={() =>
                setShowPassword(
                  !showPassword
                )
              }
              style={{
                position: "absolute",
                right: "12px",
                top: "50%",
                transform:
                  "translateY(-50%)",
                border: "none",
                background: "transparent",
                cursor: "pointer",
                color: "#2563eb",
                fontWeight: "bold",
              }}
            >
              {showPassword
                ? "Hide"
                : "Show"}
            </button>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              marginBottom: "20px",
              color: "white",
            }}
          >
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) =>
                setRememberMe(
                  e.target.checked
                )
              }
              style={{
                marginRight: "8px",
              }}
            />

            Remember Me
          </div>

          <button
            type="submit"
            disabled={loading}
            style={{
              width: "100%",
              padding: "14px",
              border: "none",
              borderRadius: "10px",
              background:
                "linear-gradient(90deg,#0ea5e9,#2563eb)",
              color: "white",
              fontWeight: "bold",
              cursor: loading
                ? "not-allowed"
                : "pointer",
            }}
          >
            {loading
              ? "Signing In..."
              : "Sign In"}
          </button>

          <div
            style={{
              marginTop: "25px",
              textAlign: "center",
              color: "#cbd5e1",
              fontSize: "14px",
            }}
          >
            Supplier Risk Dashboard v1.0
          </div>
        </form>
      </div>
    </div>
  );
}

export default Login;