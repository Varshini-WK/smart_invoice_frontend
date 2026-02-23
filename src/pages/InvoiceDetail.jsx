import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../api/axios";

export default function InvoiceDetail() {
  const { id } = useParams();

  const [invoice, setInvoice] = useState(null);
  const [payments, setPayments] = useState([]);
  const [error, setError] = useState("");

  const [paymentAmount, setPaymentAmount] = useState("");
  const [paymentReference, setPaymentReference] = useState("");

  const fetchInvoice = async () => {
    try {
      const res = await API.get(`/invoices/${id}`);
      setInvoice(res.data);
    } catch {
      setError("Failed to load invoice");
    }
  };

  const fetchPayments = async () => {
    try {
      const res = await API.get(`/invoices/${id}/payments`);
      setPayments(res.data);
    } catch (err) {
      setError("Failed to load payments");
    }
  };

  useEffect(() => {
    fetchInvoice();
    fetchPayments();
  }, [id]);

  const handleRecordPayment = async (e) => {
    e.preventDefault();
    try {
      await API.post(
        `/invoices/${id}/payments`,
        {
          amount: Number(paymentAmount),
          paymentReference,
        },
        {
          headers: {
            "X-Idempotency-Key": crypto.randomUUID()
          }
        }
      );
      setPaymentAmount("");
      setPaymentReference("");
      fetchInvoice();
      fetchPayments();
    } catch {
      alert("Payment failed");
    }
  };

  if (!invoice) return <p>Loading...</p>;
  const handleSendInvoice = async () => {
    try {
      await API.post(`/invoices/${id}/send`);
      fetchInvoice();
    } catch {
      alert("Failed to send invoice");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2 style={styles.title}>Invoice #{invoice.invoiceNumber}</h2>
        <div style={styles.headerActions}>
          <span style={{ ...styles.statusBadge, ...getStatusStyle(invoice.status) }}>
            {invoice.status}
          </span>
          {invoice.status === "DRAFT" && (
            <button
              style={styles.sendButton}
              onClick={handleSendInvoice}
            >
              Send Invoice
            </button>
          )}
        </div>
      </div>

      <div style={styles.mainContent}>
        <div style={styles.leftCol}>
          <div style={styles.card}>
            <h3 style={styles.sectionTitle}>Line Items</h3>
            <table style={styles.table}>
              <thead>
                <tr style={styles.tableHeaderRow}>
                  <th style={styles.th}>Description</th>
                  <th style={styles.th}>Qty</th>
                  <th style={styles.th}>Unit Price</th>
                  <th style={styles.th}>Tax %</th>
                  <th style={styles.th}>Discount %</th>
                </tr>
              </thead>
              <tbody>
                {invoice.lineItems?.map((item) => (
                  <tr key={item.id} style={styles.tr}>
                    <td style={styles.td}>{item.description}</td>
                    <td style={styles.td}>{item.quantity}</td>
                    <td style={styles.td}>{invoice.currency} {item.unitPrice?.toLocaleString()}</td>
                    <td style={styles.td}>{item.taxPercent}%</td>
                    <td style={styles.td}>{item.discountPercent}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div style={styles.card}>
            <h3 style={styles.sectionTitle}>Payments</h3>
            {payments.length === 0 ? (
              <p style={styles.noData}>No payments yet</p>
            ) : (
              <div style={styles.paymentList}>
                {payments.map((p) => (
                  <div key={p.id} style={styles.paymentCard}>
                    <div style={styles.paymentInfo}>
                      <span style={styles.paymentAmount}>{invoice.currency} {p.amount?.toLocaleString()}</span>
                      <span style={styles.paymentRef}>{p.paymentReference}</span>
                    </div>
                    <span style={styles.paymentDate}>{new Date(p.paymentDate || Date.now()).toLocaleDateString()}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div style={styles.rightCol}>
          <div style={styles.card}>
            <h3 style={styles.sectionTitle}>Summary</h3>
            <div style={styles.summaryRow}>
              <span>Subtotal</span>
              <span>{invoice.currency} {invoice.subtotal?.toLocaleString()}</span>
            </div>
            <div style={styles.summaryRow}>
              <span>Tax</span>
              <span>{invoice.currency} {invoice.taxTotal?.toLocaleString()}</span>
            </div>
            <div style={styles.summaryRow}>
              <span>Discount</span>
              <span style={{ color: '#d93025' }}>- {invoice.currency} {invoice.discountTotal?.toLocaleString()}</span>
            </div>
            <div style={{ ...styles.summaryRow, ...styles.totalRow }}>
              <span>Total</span>
              <span>{invoice.currency} {invoice.totalAmount?.toLocaleString()}</span>
            </div>
            <div style={styles.summaryRow}>
              <span>Amount Paid</span>
              <span style={{ color: '#1e7e34' }}>{invoice.currency} {invoice.amountPaid?.toLocaleString()}</span>
            </div>
            <div style={{ ...styles.summaryRow, fontWeight: '700', fontSize: '18px', marginTop: '10px', color: '#ffab00' }}>
              <span>Balance Due</span>
              <span>{invoice.currency} {(invoice.totalAmount - invoice.amountPaid)?.toLocaleString()}</span>
            </div>
          </div>

          {invoice.status !== "PAID" && (
            <div style={styles.card}>
              <h3 style={styles.sectionTitle}>Record Payment</h3>
              <form onSubmit={handleRecordPayment} style={styles.paymentForm}>
                <div style={styles.inputGroup}>
                  <label style={styles.label}>Amount</label>
                  <input
                    type="number"
                    style={styles.input}
                    placeholder="0.00"
                    value={paymentAmount}
                    onChange={(e) => setPaymentAmount(e.target.value)}
                  />
                </div>
                <div style={styles.inputGroup}>
                  <label style={styles.label}>Reference</label>
                  <input
                    style={styles.input}
                    placeholder="Payment ID / Mode"
                    value={paymentReference}
                    onChange={(e) => setPaymentReference(e.target.value)}
                  />
                </div>
                <button type="submit" style={styles.payButton}>Record Payment</button>
              </form>
            </div>
          )}
        </div>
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
    borderBottom: "1px solid #eee",
    paddingBottom: "20px",
  },
  title: {
    margin: 0,
    fontSize: "28px",
    color: "#333",
  },
  headerActions: {
    display: "flex",
    alignItems: "center",
    gap: "15px",
  },
  mainContent: {
    display: "grid",
    gridTemplateColumns: "2fr 1fr",
    gap: "30px",
  },
  leftCol: {
    display: "flex",
    flexDirection: "column",
    gap: "30px",
  },
  rightCol: {
    display: "flex",
    flexDirection: "column",
    gap: "30px",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: "12px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
    padding: "25px",
    border: "1px solid #eee",
  },
  sectionTitle: {
    margin: "0 0 20px 0",
    fontSize: "18px",
    fontWeight: "600",
    color: "#333",
    borderBottom: "1px solid #f0f0f0",
    paddingBottom: "10px",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    textAlign: "left",
  },
  tableHeaderRow: {
    borderBottom: "2px solid #eee",
  },
  th: {
    padding: "12px 10px",
    fontSize: "13px",
    fontWeight: "600",
    color: "#5f6368",
    textTransform: "uppercase",
  },
  tr: {
    borderBottom: "1px solid #f0f0f0",
  },
  td: {
    padding: "15px 10px",
    fontSize: "15px",
    color: "#3c4043",
  },
  summaryRow: {
    display: "flex",
    justifyContent: "space-between",
    padding: "10px 0",
    fontSize: "15px",
    color: "#5f6368",
  },
  totalRow: {
    borderTop: "2px solid #eee",
    marginTop: "10px",
    paddingTop: "15px",
    fontWeight: "700",
    fontSize: "20px",
    color: "#333",
  },
  statusBadge: {
    padding: "6px 16px",
    borderRadius: "20px",
    fontSize: "13px",
    fontWeight: "600",
  },
  sendButton: {
    padding: "10px 20px",
    borderRadius: "8px",
    border: "none",
    backgroundColor: "#ffab00",
    color: "#fff",
    fontWeight: "600",
    cursor: "pointer",
    transition: "background 0.2s",
  },
  paymentList: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  paymentCard: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px",
    borderRadius: "8px",
    backgroundColor: "#fcfcfc",
    border: "1px solid #f0f0f0",
  },
  paymentInfo: {
    display: "flex",
    flexDirection: "column",
    gap: "4px",
  },
  paymentAmount: {
    fontWeight: "600",
    fontSize: "16px",
    color: "#333",
  },
  paymentRef: {
    fontSize: "13px",
    color: "#777",
  },
  paymentDate: {
    fontSize: "13px",
    color: "#5f6368",
  },
  noData: {
    color: "#999",
    fontStyle: "italic",
    textAlign: "center",
  },
  paymentForm: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },
  inputGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "5px",
  },
  label: {
    fontSize: "13px",
    fontWeight: "600",
    color: "#5f6368",
  },
  input: {
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #ddd",
    fontSize: "15px",
  },
  payButton: {
    marginTop: "5px",
    padding: "12px",
    borderRadius: "8px",
    border: "none",
    backgroundColor: "#ffab00",
    color: "#fff",
    fontWeight: "600",
    cursor: "pointer",
  }
};