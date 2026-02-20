import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../api/axios";

export default function CustomerDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [customer, setCustomer] = useState(null);
  const [error, setError] = useState("");

  const fetchCustomer = async () => {
    try {
      const res = await API.get(`/customers/${id}`);
      setCustomer(res.data);
    } catch (err) {
      setError("Failed to load customer");
    }
  };

  useEffect(() => {
    fetchCustomer();
  }, []);

  const handleUpdate = async (e) => {
    e.preventDefault();
    setError("");

    try {
      await API.put(`/customers/${id}`, {
        name: customer.name,
        email: customer.email,
        phone: customer.phone,
      });

      alert("Customer updated successfully");
    } catch (err) {
      setError("Update failed");
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this customer?"))
      return;

    try {
      await API.delete(`/customers/${id}`);
      alert("Customer deleted");
      navigate("/customers");
    } catch (err) {
      setError("Delete failed");
    }
  };

  if (!customer) return <p>Loading...</p>;

return (
    <div style={styles.container}>
      <h2 style={styles.title}>Customer Details</h2>

      {error && <p style={styles.error}>{error}</p>}

      <form onSubmit={handleUpdate} style={styles.form}>
        <input
          type="text"
          placeholder="Name"
          value={customer.name}
          onChange={(e) => setCustomer({ ...customer, name: e.target.value })}
          style={styles.input}
        />
        <input
          type="email"
          placeholder="Email"
          value={customer.email || ""}
          onChange={(e) => setCustomer({ ...customer, email: e.target.value })}
          style={styles.input}
        />
        <input
          type="text"
          placeholder="Phone"
          value={customer.phone || ""}
          onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
          style={styles.input}
        />

        <div style={styles.actions}>
          <button type="submit" style={styles.updateBtn}>Update Customer</button>
          <button type="button" onClick={handleDelete} style={styles.deleteBtn}>Delete Customer</button>
        </div>
      </form>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    width: "100vw",
    background: "linear-gradient(135deg, #fffde7 0%, #fff8e1 40%, #ffecb3 100%)",
    padding: "48px 40px",
    boxSizing: "border-box",
  },
  title: {
    fontSize: "26px",
    fontWeight: "700",
    color: "#1a1200",
    marginBottom: "32px",
    letterSpacing: "-0.3px",
    borderBottom: "2px solid rgba(255, 214, 0, 0.5)",
    paddingBottom: "16px",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "14px",
    maxWidth: "600px",
  },
  input: {
    width: "100%",
    padding: "13px 16px",
    borderRadius: "10px",
    border: "1.5px solid rgba(255, 190, 0, 0.35)",
    background: "rgba(255, 255, 255, 0.7)",
    fontSize: "15px",
    color: "#1a1200",
    outline: "none",
    boxSizing: "border-box",
  },
  actions: {
    display: "flex",
    gap: "12px",
    marginTop: "8px",
  },
  updateBtn: {
    flex: 1,
    padding: "13px",
    borderRadius: "10px",
    border: "none",
    background: "linear-gradient(135deg, #ffd600, #ffab00)",
    color: "#1a1200",
    fontSize: "15px",
    fontWeight: "600",
    cursor: "pointer",
    boxSizing: "border-box",
    boxShadow: "0 4px 16px rgba(255, 171, 0, 0.4)",
  },
  deleteBtn: {
    flex: 1,
    padding: "13px",
    borderRadius: "10px",
    border: "none",
    background: "linear-gradient(135deg, #ff5f5f, #e53935)",
    color: "#fff",
    fontSize: "15px",
    fontWeight: "600",
    cursor: "pointer",
    boxSizing: "border-box",
    boxShadow: "0 4px 16px rgba(229, 57, 53, 0.3)",
  },
  error: {
    color: "#c0392b",
    fontSize: "13px",
    marginBottom: "12px",
  },
  loading: {
    padding: "48px 40px",
    color: "#8a7240",
  },
};
