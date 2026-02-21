import { useNavigate } from "react-router-dom";

export default function Sidebar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("businessId");
    window.location.reload(); // simple reset
  };

  return (
    <div style={styles.sidebar}>
      <h2 style={styles.logo}>SmartInvoice</h2>

      <button onClick={() => navigate("/customers")} style={styles.link}>
        Customers
      </button>

      <button onClick={() => navigate("/invoices")} style={styles.link}>
        Invoices
      </button>

      <button onClick={() => navigate("/reports")} style={styles.link}>
        Reports
      </button>

      <button onClick={handleLogout} style={styles.logout}>
        Logout
      </button>
    </div>
  );
}

const styles = {
  sidebar: {
    width: "230px",
    background: "linear-gradient(180deg, #ffd600, #ffab00)",
    padding: "20px",
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },
  logo: {
    marginBottom: "30px",
  },
  link: {
    padding: "10px",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  },
  logout: {
    marginTop: "auto",
    padding: "10px",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    backgroundColor: "#fff",
  },
};