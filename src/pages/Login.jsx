import { useState } from "react";
import API from "../api/axios";
import { useNavigate } from "react-router-dom";

export default function Login({ onLoginSuccess }) {
    const navigate = useNavigate();
  const [newname, setName] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

const handleLogin = async (e) => {
  e.preventDefault();
  setError("");

  if (!newname || !password) {
    setError("Both fields are required");
    return;
  }

  try {
    setLoading(true);

    const response = await API.post("/auth/login", {
      newname,
      password,
    });

    const businessId = response.data.businessId;

    localStorage.setItem("businessId", businessId);
    if (onLoginSuccess) onLoginSuccess(businessId);

    navigate("/customers");

  } catch (err) {
    if (err.response) {
      setError("Invalid business name or password");
    } else {
      setError("Server not reachable");
    }
  } finally {
    setLoading(false);
  }
};
   return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Smart Invoice Login</h2>

        <form onSubmit={handleLogin}>
          <input
            type="text"
            placeholder="Business Name"
            value={newname}
            onChange={(e) => setName(e.target.value)}
            style={styles.input}
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={styles.input}
          />

          {error && <p style={styles.error}>{error}</p>}

          <button type="submit" style={styles.button} disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    background: "linear-gradient(135deg, #fffde7 0%, #fff8e1 40%, #ffecb3 100%)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  card: {
    background: "linear-gradient(160deg, #ffffff 0%, #fffde7 100%)",
    padding: "48px 40px",
    borderRadius: "20px",
    width: "360px",
    border: "1px solid rgba(255, 214, 0, 0.4)",
    boxShadow: "0 8px 40px rgba(255, 171, 0, 0.2), 0 2px 8px rgba(0,0,0,0.06)",
  },
  title: {
    textAlign: "center",
    marginBottom: "28px",
    fontSize: "22px",
    fontWeight: "700",
    color: "#1a1200",
    letterSpacing: "-0.3px",
  },
  input: {
    width: "100%",
    padding: "12px 16px",
    marginBottom: "14px",
    borderRadius: "10px",
    border: "1.5px solid rgba(255, 190, 0, 0.35)",
    background: "rgba(255, 253, 225, 0.8)",
    fontSize: "15px",
    color: "#1a1200",
    outline: "none",
    boxSizing: "border-box",
  },
  button: {
    width: "100%",
    padding: "13px",
    borderRadius: "10px",
    border: "none",
    background: "linear-gradient(135deg, #ffd600, #ffab00)",
    color: "#1a1200",
    fontSize: "15px",
    fontWeight: "600",
    cursor: "pointer",
    marginTop: "4px",
    boxShadow: "0 4px 16px rgba(255, 171, 0, 0.4)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  error: {
    color: "#c0392b",
    fontSize: "13px",
    textAlign: "center",
    marginBottom: "12px",
  },
};