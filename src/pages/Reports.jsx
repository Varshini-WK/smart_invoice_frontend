import { useEffect, useState } from "react";
import API from "../api/axios";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  BarChart,
  Bar,
} from "recharts";

export default function Reports() {
  const today = new Date().toISOString().split("T")[0];

  const [startDate, setStartDate] = useState("2026-01-01");
  const [endDate, setEndDate] = useState(today);

  const [revenue, setRevenue] = useState(0);
  const [monthly, setMonthly] = useState([]);
  const [byCustomer, setByCustomer] = useState([]);
  const [outstanding, setOutstanding] = useState([]);
  const [overdue, setOverdue] = useState([]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchReports = async () => {
    try {
      setLoading(true);
      setError("");

      const revenueRes = await API.get(
        `/reports/revenue?startDate=${startDate}&endDate=${endDate}`
      );

      const monthlyRes = await API.get("/reports/monthly");
      const customerRes = await API.get("/reports/revenue-by-customer");
      const outstandingRes = await API.get("/reports/outstanding");
      const overdueRes = await API.get("/reports/overdue");

      setRevenue(revenueRes.data.totalRevenue || 0);
      setMonthly(monthlyRes.data || []);
      setByCustomer(customerRes.data || []);
      setOutstanding(outstandingRes.data || []);
      setOverdue(overdueRes.data || []);
    } catch (err) {
      setError("Failed to load reports");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReports();
  }, []);

  return (
    <div>
      <h2>Reports Dashboard</h2>

      {/* Date Filters */}
      <div style={styles.filters}>
        <input
          type="date"
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
        />
        <input
          type="date"
          value={endDate}
          onChange={(e) => setEndDate(e.target.value)}
        />
        <button onClick={fetchReports}>Apply</button>
      </div>

      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {/* KPI Cards */}
      <div style={styles.cards}>
        <div style={styles.card}>
          <h4>Total Revenue</h4>
          <p>{revenue}</p>
        </div>
        <div style={styles.card}>
          <h4>Outstanding</h4>
          <p>{outstanding.length}</p>
        </div>
        <div style={styles.card}>
          <h4>Overdue</h4>
          <p>{overdue.length}</p>
        </div>
      </div>

      {/* Monthly Revenue */}
      <h3>Monthly Revenue</h3>
      <LineChart width={600} height={300} data={monthly}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="month" />
        <YAxis />
        <Tooltip />
        <Line type="monotone" dataKey="revenue" stroke="#ffab00" />
      </LineChart>

      {/* Revenue by Customer */}
      <h3>Revenue by Customer</h3>
      <BarChart width={600} height={300} data={byCustomer}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="customerName" />
        <YAxis />
        <Tooltip />
        <Bar dataKey="totalRevenue" fill="#ffd600" />
      </BarChart>

      {/* Overdue Table */}
      <h3>Overdue Invoices</h3>
      <table style={styles.table}>
        <thead>
          <tr>
            <th>Invoice</th>
            <th>Customer</th>
            <th>Due Date</th>
            <th>Amount</th>
          </tr>
        </thead>
        <tbody>
          {overdue.map((inv) => (
            <tr key={inv.id}>
              <td>{inv.invoiceNumber}</td>
              <td>{inv.customerName}</td>
              <td>{inv.dueDate}</td>
              <td>{inv.totalAmount}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const styles = {
  filters: {
    display: "flex",
    gap: "10px",
    marginBottom: "20px",
  },
  cards: {
    display: "flex",
    gap: "20px",
    marginBottom: "30px",
  },
  card: {
    padding: "20px",
    backgroundColor: "#fff8e1",
    borderRadius: "12px",
    minWidth: "200px",
    boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
  },
};