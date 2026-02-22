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
    <div>
      <div style={styles.header}>
        <h2>Invoices</h2>
        <button
          style={styles.createBtn}
          onClick={() => navigate("/invoices/new")}
        >
          + Create Invoice
        </button>
      </div>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <table style={styles.table}>
        <thead>
          <tr>
            <th>Invoice No</th>
            <th>Status</th>
            <th>Total</th>
            <th>Paid</th>
            <th>Due Date</th>
          </tr>
        </thead>
        <tbody>
          {invoices.map((inv) => (
            <tr
              key={inv.id}
              style={{ cursor: "pointer" }}
              onClick={() => navigate(`/invoices/${inv.id}`)}
            >
              <td>{inv.invoiceNumber}</td>
              <td>{inv.status}</td>
              <td>{inv.totalAmount}</td>
              <td>{inv.amountPaid}</td>
              <td>{inv.dueDate}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const styles = {
  header: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "20px",
  },
  createBtn: {
    padding: "8px 12px",
    borderRadius: "8px",
    border: "none",
    background: "#ffab00",
    cursor: "pointer",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
  },
};