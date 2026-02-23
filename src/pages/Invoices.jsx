import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

export default function Invoices() {
  const [invoices, setInvoices] = useState([]);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const fetchInvoices = async () => {
    try {
      const res = await API.get("/invoices");
      setInvoices(res.data);
    } catch (err) {
      setError("Failed to load invoices");
    }
  };

  useEffect(() => {
    fetchInvoices();
  }, []);

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2 style={styles.title}>Invoices</h2>
        <button
          style={styles.createBtn}
          onClick={() => navigate("/invoices/new")}
        >
          + Create Invoice
        </button>
      </div>

      {error && <div style={styles.error}>{error}</div>}

      <div style={styles.tableWrapper}>
        <table style={styles.table}>
          <thead>
            <tr style={styles.tableHeaderRow}>
              <th style={styles.th}>Invoice No</th>
              <th style={styles.th}>Status</th>
              <th style={styles.th}>Total</th>
              <th style={styles.th}>Paid</th>
              <th style={styles.th}>Due Date</th>
            </tr>
          </thead>
          <tbody>
            {invoices.map((inv) => (
              <tr
                key={inv.id}
                style={styles.tr}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = styles.trHover.backgroundColor}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                onClick={() => navigate(`/invoices/${inv.id}`)}
              >
                <td style={styles.td}>{inv.invoiceNumber}</td>
                <td style={styles.td}>
                  <span style={{ ...styles.statusBadge, ...getStatusStyle(inv.status) }}>
                    {inv.status}
                  </span>
                </td>
                <td style={{ ...styles.td, fontWeight: '600' }}>{inv.currency} {inv.totalAmount?.toLocaleString()}</td>
                <td style={styles.td}>{inv.currency} {inv.amountPaid?.toLocaleString()}</td>
                <td style={styles.td}>{new Date(inv.dueDate).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const getStatusStyle = (status) => {
  switch (status) {
    case 'PAID': return { backgroundColor: '#e6f4ea', color: '#1e7e34' };
    case 'DRAFT': return { backgroundColor: '#f1f3f4', color: '#5f6368' };
    case 'SENT': return { backgroundColor: '#e8f0fe', color: '#1967d2' };
    case 'OVERDUE': return { backgroundColor: '#fce8e6', color: '#d93025' };
    default: return { backgroundColor: '#f1f3f4', color: '#5f6368' };
  }
};

const styles = {
  container: {
    padding: "20px",
    maxWidth: "1200px",
    margin: "0 auto",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "30px",
  },
  title: {
    margin: 0,
    fontSize: "24px",
    color: "#333",
  },
  createBtn: {
    padding: "10px 20px",
    borderRadius: "8px",
    border: "none",
    background: "#ffab00",
    color: "#fff",
    fontWeight: "600",
    cursor: "pointer",
    transition: "background 0.2s",
  },
  error: {
    color: "#d93025",
    backgroundColor: "#fce8e6",
    padding: "10px 15px",
    borderRadius: "8px",
    marginBottom: "20px",
  },
  tableWrapper: {
    backgroundColor: "#fff",
    borderRadius: "12px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
    overflow: "hidden",
    border: "1px solid #eee",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    textAlign: "left",
  },
  tableHeaderRow: {
    backgroundColor: "#f8f9fa",
    borderBottom: "2px solid #eee",
  },
  th: {
    padding: "15px 20px",
    fontSize: "14px",
    fontWeight: "600",
    color: "#5f6368",
    textTransform: "uppercase",
    letterSpacing: "0.5px",
  },
  tr: {
    borderBottom: "1px solid #eee",
    transition: "background-color 0.2s",
    cursor: "pointer",
  },
  trHover: {
    backgroundColor: "#fff9eb",
  },
  td: {
    padding: "15px 20px",
    fontSize: "15px",
    color: "#3c4043",
  },
  statusBadge: {
    padding: "4px 12px",
    borderRadius: "16px",
    fontSize: "12px",
    fontWeight: "600",
    display: "inline-block",
  }
};