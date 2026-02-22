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
    } catch {
      // ignore if not implemented yet
    }
  };

  useEffect(() => {
    fetchInvoice();
    fetchPayments();
  }, [id]);

  const handleRecordPayment = async (e) => {
    e.preventDefault();
    try {
await API.post(`/invoices/${id}/payments`, {
  amount: Number(paymentAmount),
  paymentReference,
});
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
    <div>
      <h2>Invoice #{invoice.invoiceNumber}</h2>
      {invoice.status === "DRAFT" && (
  <button
    style={styles.sendButton}
    onClick={handleSendInvoice}
  >
    Send Invoice
  </button>
)}

      <p>Status: <strong>{invoice.status}</strong></p>

      <h3>Line Items</h3>

      <table style={styles.table}>
        <thead>
          <tr>
            <th>Description</th>
            <th>Qty</th>
            <th>Unit</th>
            <th>Tax %</th>
            <th>Discount %</th>
          </tr>
        </thead>
        <tbody>
          {invoice.lineItems?.map((item) => (
            <tr key={item.id}>
              <td>{item.description}</td>
              <td>{item.quantity}</td>
              <td>{item.unitPrice}</td>
              <td>{item.taxPercent}</td>
              <td>{item.discountPercent}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h3>Totals</h3>
      <p>Subtotal: {invoice.subtotal}</p>
      <p>Tax: {invoice.taxTotal}</p>
      <p>Discount: {invoice.discountTotal}</p>
      <p>Total: {invoice.totalAmount}</p>
      <p>Paid: {invoice.amountPaid}</p>

      <h3>Payments</h3>

      {payments.length === 0 && <p>No payments yet</p>}

      <ul>
        {payments.map((p) => (
          <li key={p.id}>
            {p.amount} — {p.paymentReference}
          </li>
        ))}
      </ul>

      {invoice.status !== "PAID" && (
        <>
          <h3>Record Payment</h3>
          <form onSubmit={handleRecordPayment} style={styles.paymentForm}>
            <input
              type="number"
              placeholder="Amount"
              value={paymentAmount}
              onChange={(e) => setPaymentAmount(e.target.value)}
            />
            <input
              placeholder="Reference"
              value={paymentReference}
              onChange={(e) => setPaymentReference(e.target.value)}
            />
            <button type="submit">Pay</button>
          </form>
        </>
      )}
    </div>
  );
}

const styles = {
  table: {
    width: "100%",
    borderCollapse: "collapse",
    marginBottom: "20px",
  },
  paymentForm: {
    display: "flex",
    gap: "10px",
    maxWidth: "400px",
  },
  sendButton: {
  padding: "8px 14px",
  borderRadius: "8px",
  border: "none",
  backgroundColor: "#ffab00",
  cursor: "pointer",
  marginBottom: "15px",
},
};