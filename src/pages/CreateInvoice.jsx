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
  const [gst,setGst]=useState();

  const [lineItems, setLineItems] = useState([
    {
      description: "",
      quantity: 1,
      unitPrice: 0,
      taxPercent: {gst},
      discountPercent: 0,
    },
  ]);

  const [error, setError] = useState("");

  useEffect(() => {
    API.get("/customers")
      .then((res) => setCustomers(res.data))
      .catch(() => setError("Failed to load customers"));
  }, []);
  
useEffect(() => {
  setLineItems(items =>
    items.map(item => ({
      ...item,
      taxPercent: Number(gst),
    }))
  );
}, [gst]);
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
        gst,
        lineItems,
      });

      navigate("/invoices");
    } catch (err) {
      setError("Failed to create invoice");
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Create New Invoice</h2>

      {error && <div style={styles.error}>{error}</div>}

      <form onSubmit={handleSubmit} style={styles.form}>
        <div style={styles.card}>
          <h3 style={styles.sectionTitle}>Basic Information</h3>
          <div style={styles.grid}>
            <div style={styles.inputGroup}>
              <label style={styles.label}>Invoice Number</label>
              <input
                style={styles.input}
                placeholder="INV-001"
                value={invoiceNumber}
                onChange={(e) => setInvoiceNumber(e.target.value)}
              />
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>Select Customer</label>
              <select
                style={styles.input}
                value={customerId}
                onChange={(e) => setCustomerId(e.target.value)}
              >
                <option value="">Choose a customer...</option>
                {customers.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>Issue Date</label>
              <input
                type="date"
                style={styles.input}
                value={issueDate}
                onChange={(e) => setIssueDate(e.target.value)}
              />
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>Due Date</label>
              <input
                type="date"
                style={styles.input}
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
              />
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>Currency</label>
              <select
                style={styles.input}
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
              >
                <option value="USD">USD - US Dollar</option>
                <option value="INR">INR - Indian Rupee</option>
              </select>
            </div>

<div style={styles.inputGroup}>
  <lable style={styles.label}>GST</lable>
  <input style={styles.input}value={gst} onChange={(e)=>setGst(e.target.value)}></input>
</div>

          </div>
        </div>

        <div style={styles.card}>
          <h3 style={styles.sectionTitle}>Line Items</h3>

          <div style={styles.lineItemsHeader}>
            <span style={styles.liLabel}>Description</span>
            <span style={styles.liLabel}>Qty</span>
            <span style={styles.liLabel}>Unit Price</span>
            <span style={styles.liLabel}>Tax %</span>
            <span style={styles.liLabel}>Discount %</span>
            <span></span>
          </div>

          <div style={styles.lineItemList}>
            {lineItems.map((item, index) => (
              <div key={index} style={styles.lineItemRow}>
                <input
                  style={styles.input}
                  placeholder="Task description"
                  value={item.description}
                  onChange={(e) =>
                    handleLineItemChange(index, "description", e.target.value)
                  }
                />

                <input
                  type="number"
                  style={styles.input}
                  placeholder="1"
                  value={item.quantity}
                  onChange={(e) =>
                    handleLineItemChange(index, "quantity", Number(e.target.value))
                  }
                />

                <input
                  type="number"
                  style={styles.input}
                  placeholder="0.00"
                  value={item.unitPrice}
                  onChange={(e) =>
                    handleLineItemChange(index, "unitPrice", Number(e.target.value))
                  }
                />

                <input
                  type="number"
                  style={styles.input}
                  placeholder="0"
                  value={item.taxPercent}
                  onChange={(e) =>
                    handleLineItemChange(index, "taxPercent", Number(e.target.value))
                  }
                />

                <input
                  type="number"
                  style={styles.input}
                  placeholder="0"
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
                  <button
                    type="button"
                    onClick={() => removeLineItem(index)}
                    style={styles.removeBtn}
                  >
                    ×
                  </button>
                )}
              </div>
            ))}
          </div>

          <button type="button" onClick={addLineItem} style={styles.addBtn}>
            + Add Line Item
          </button>
        </div>

        <div style={styles.formActions}>
          <button type="button" onClick={() => navigate("/invoices")} style={styles.cancelBtn}>
            Cancel
          </button>
          <button type="submit" style={styles.submitBtn}>
            Create Invoice
          </button>
        </div>
      </form>
    </div>
  );
}

const styles = {
  container: {
    padding: "20px",
    maxWidth: "1000px",
    margin: "0 auto",
  },
  title: {
    fontSize: "28px",
    marginBottom: "30px",
    color: "#333",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: "12px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
    padding: "25px",
    border: "1px solid #eee",
    marginBottom: "30px",
  },
  sectionTitle: {
    margin: "0 0 20px 0",
    fontSize: "18px",
    fontWeight: "600",
    color: "#333",
    borderBottom: "1px solid #f0f0f0",
    paddingBottom: "10px",
  },
  form: {
    display: "flex",
    flexDirection: "column",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "20px",
  },
  inputGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },
  label: {
    fontSize: "14px",
    fontWeight: "600",
    color: "#5f6368",
  },
  input: {
    padding: "10px 12px",
    borderRadius: "8px",
    border: "1px solid #ddd",
    fontSize: "15px",
    outline: "none",
    transition: "border-color 0.2s",
    "&:focus": {
      borderColor: "#ffab00",
    }
  },
  lineItemsHeader: {
    display: "grid",
    gridTemplateColumns: "2fr 80px 120px 80px 100px 40px",
    gap: "12px",
    marginBottom: "10px",
    padding: "0 5px",
  },
  liLabel: {
    fontSize: "13px",
    fontWeight: "600",
    color: "#5f6368",
    textTransform: "uppercase",
  },
  lineItemList: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    marginBottom: "20px",
  },
  lineItemRow: {
    display: "grid",
    gridTemplateColumns: "2fr 80px 120px 80px 100px 40px",
    gap: "12px",
    alignItems: "center",
  },
  addBtn: {
    padding: "10px 15px",
    borderRadius: "8px",
    border: "2px dashed #ddd",
    backgroundColor: "#fafafa",
    color: "#5f6368",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.2s",
    width: "100%",
    "&:hover": {
      borderColor: "#ffab00",
      color: "#ffab00",
    }
  },
  removeBtn: {
    color: "#d93025",
    fontSize: "24px",
    fontWeight: "300",
    cursor: "pointer",
    padding: "0",
    border: "none",
    background: "transparent",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  formActions: {
    display: "flex",
    justifyContent: "flex-end",
    gap: "15px",
    marginTop: "10px",
  },
  cancelBtn: {
    padding: "12px 25px",
    borderRadius: "8px",
    border: "1px solid #ddd",
    backgroundColor: "#fff",
    color: "#5f6368",
    fontWeight: "600",
    cursor: "pointer",
  },
  submitBtn: {
    padding: "12px 30px",
    borderRadius: "8px",
    border: "none",
    backgroundColor: "#ffab00",
    color: "#fff",
    fontWeight: "600",
    cursor: "pointer",
    boxShadow: "0 4px 6px rgba(255, 171, 0, 0.2)",
  },
  error: {
    color: "#d93025",
    backgroundColor: "#fce8e6",
    padding: "12px 20px",
    borderRadius: "8px",
    marginBottom: "25px",
    fontSize: "14px",
    border: "1px solid #f5c2c7",
  }
};