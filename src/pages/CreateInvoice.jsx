import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

export default function CreateInvoice() {
  const navigate = useNavigate();

  const [customers, setCustomers] = useState([]);
  const [invoiceNumber, setInvoiceNumber] = useState("");
  const [customerId, setCustomerId] = useState("");
  const [issueDate, setIssueDate] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [currency, setCurrency] = useState("USD");

  const [lineItems, setLineItems] = useState([
    {
      description: "",
      quantity: 1,
      unitPrice: 0,
      taxPercent: 0,
      discountPercent: 0,
    },
  ]);

  const [error, setError] = useState("");

  useEffect(() => {
    API.get("/customers")
      .then((res) => setCustomers(res.data))
      .catch(() => setError("Failed to load customers"));
  }, []);

  const handleLineItemChange = (index, field, value) => {
    const updated = [...lineItems];
    updated[index][field] = value;
    setLineItems(updated);
  };

  const addLineItem = () => {
    setLineItems([
      ...lineItems,
      {
        description: "",
        quantity: 1,
        unitPrice: 0,
        taxPercent: 0,
        discountPercent: 0,
      },
    ]);
  };

  const removeLineItem = (index) => {
    const updated = lineItems.filter((_, i) => i !== index);
    setLineItems(updated);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!invoiceNumber || !customerId || !issueDate || !dueDate) {
      setError("All invoice fields required");
      return;
    }

    if (lineItems.length === 0) {
      setError("At least one line item required");
      return;
    }

    try {
      await API.post("/invoices", {
        invoiceNumber,
        customerId,
        issueDate,
        dueDate,
        currency,
        lineItems,
      });

      navigate("/invoices");
    } catch (err) {
      setError("Failed to create invoice");
    }
  };

  return (
    <div>
      <h2>Create Invoice</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          placeholder="Invoice Number"
          value={invoiceNumber}
          onChange={(e) => setInvoiceNumber(e.target.value)}
        />

        <select
          value={customerId}
          onChange={(e) => setCustomerId(e.target.value)}
        >
          <option value="">Select Customer</option>
          {customers.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>

        <input
          type="date"
          value={issueDate}
          onChange={(e) => setIssueDate(e.target.value)}
        />

        <input
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
        />

        <select
          value={currency}
          onChange={(e) => setCurrency(e.target.value)}
        >
          <option value="USD">USD</option>
          <option value="INR">INR</option>
        </select>

        <h3>Line Items</h3>

        {lineItems.map((item, index) => (
          <div key={index} style={styles.lineItemRow}>
            <input
              placeholder="Description"
              value={item.description}
              onChange={(e) =>
                handleLineItemChange(index, "description", e.target.value)
              }
            />

            <input
              type="number"
              placeholder="Qty"
              value={item.quantity}
              onChange={(e) =>
                handleLineItemChange(index, "quantity", Number(e.target.value))
              }
            />

            <input
              type="number"
              placeholder="Unit Price"
              value={item.unitPrice}
              onChange={(e) =>
                handleLineItemChange(index, "unitPrice", Number(e.target.value))
              }
            />

            <input
              type="number"
              placeholder="Tax %"
              value={item.taxPercent}
              onChange={(e) =>
                handleLineItemChange(index, "taxPercent", Number(e.target.value))
              }
            />

            <input
              type="number"
              placeholder="Discount %"
              value={item.discountPercent}
              onChange={(e) =>
                handleLineItemChange(
                  index,
                  "discountPercent",
                  Number(e.target.value)
                )
              }
            />

            {lineItems.length > 1 && (
              <button type="button" onClick={() => removeLineItem(index)}>
                Remove
              </button>
            )}
          </div>
        ))}

        <button type="button" onClick={addLineItem}>
          + Add Line Item
        </button>

        <button type="submit">Create Invoice</button>
      </form>
    </div>
  );
}

const styles = {
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    maxWidth: "600px",
  },
  lineItemRow: {
    display: "grid",
    gridTemplateColumns: "1fr 80px 120px 80px 100px auto",
    gap: "8px",
    alignItems: "center",
  },
};