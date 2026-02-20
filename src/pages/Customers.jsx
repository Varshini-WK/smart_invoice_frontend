import { useEffect, useState } from "react";
import API from "../api/axios";
import { useNavigate } from "react-router-dom";

export default function Customers() {
    const navigate = useNavigate();
  const [customers, setCustomers] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");

  const fetchCustomers = async () => {
    try {
      const res = await API.get("/customers");
      setCustomers(res.data);
    } catch (err) {
      setError("Failed to fetch customers");
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    setError("");

    if (!name) {
      setError("Name is required");
      return;
    }

    try {
      await API.post("/customers", {
        name,
        email,
        phone,
      });

      setName("");
      setEmail("");
      setPhone("");

      fetchCustomers();
    } catch (err) {
      setError("Failed to create customer");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Customer Management</h2>

        <form onSubmit={handleCreate} style={styles.form}>
          <input
            style={styles.input}
            type="text"
            placeholder="Customer Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            style={styles.input}
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            style={styles.input}
            type="text"
            placeholder="Phone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
          <button type="submit" style={styles.button}>Add Customer</button>
        </form>

        {error && <p style={styles.error}>{error}</p>}

        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Name</th>
              <th style={styles.th}>Email</th>
              <th style={styles.th}>Phone</th>
            </tr>
          </thead>
          <tbody>
            {customers.map((c, i) => (
              <tr
                key={c.id}
                onClick={() => navigate(`/customers/${c.id}`)}
                style={{
                  ...styles.tr,
                  backgroundColor: i % 2 === 0 ? "#fffef5" : "#fffde7",
                }}
                onMouseEnter={e => e.currentTarget.style.backgroundColor = "#fff8c4"}
                onMouseLeave={e => e.currentTarget.style.backgroundColor = i % 2 === 0 ? "#fffef5" : "#fffde7"}
              >
                <td style={styles.td}>{c.name}</td>
                <td style={styles.td}>{c.email}</td>
                <td style={styles.td}>{c.phone}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    width: "100vw",
    background: "linear-gradient(135deg, #fffde7 0%, #fff8e1 40%, #ffecb3 100%)",
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start",
    padding: "48px 24px",
    boxSizing: "border-box",
  },
  card: {
    background: "linear-gradient(160deg, #ffffff 0%, #fffde7 100%)",
    borderRadius: "20px",
    padding: "40px",
    width: "100%",
    maxWidth: "800px",
    border: "1px solid rgba(255, 214, 0, 0.4)",
    boxShadow: "0 8px 40px rgba(255, 171, 0, 0.2), 0 2px 8px rgba(0,0,0,0.06)",
    boxSizing: "border-box",
  },
  title: {
    fontSize: "22px",
    fontWeight: "700",
    color: "#1a1200",
    marginBottom: "28px",
    letterSpacing: "-0.3px",
  },
  form: {
    display: "flex",
    gap: "12px",
    flexWrap: "wrap",
    marginBottom: "20px",
  },
  input: {
    flex: "1 1 160px",
    padding: "12px 16px",
    borderRadius: "10px",
    border: "1.5px solid rgba(255, 190, 0, 0.35)",
    background: "rgba(255, 253, 225, 0.8)",
    fontSize: "15px",
    color: "#1a1200",
    outline: "none",
    boxSizing: "border-box",
  },
  button: {
    padding: "12px 24px",
    borderRadius: "10px",
    border: "none",
    background: "linear-gradient(135deg, #ffd600, #ffab00)",
    color: "#1a1200",
    fontSize: "15px",
    fontWeight: "600",
    cursor: "pointer",
    boxShadow: "0 4px 16px rgba(255, 171, 0, 0.4)",
    boxSizing: "border-box",
  },
  error: {
    color: "#c0392b",
    fontSize: "13px",
    marginBottom: "12px",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    borderRadius: "12px",
    overflow: "hidden",
    border: "1px solid rgba(255, 214, 0, 0.3)",
    marginTop: "8px",
  },
  th: {
    background: "linear-gradient(135deg, #ffd600, #ffab00)",
    padding: "13px 16px",
    textAlign: "left",
    fontWeight: "600",
    fontSize: "13px",
    color: "#1a1200",
    letterSpacing: "0.3px",
  },
  tr: {
    cursor: "pointer",
    transition: "background-color 0.15s ease",
  },
  td: {
    padding: "13px 16px",
    fontSize: "14px",
    color: "#1a1200",
    borderTop: "1px solid rgba(255, 214, 0, 0.2)",
  },
};