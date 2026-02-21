import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Customers from "./pages/Customers";
import CustomerDetail from "./pages/CustomerDetail";
import Layout from "./components/Layout";
import { useState } from "react";

function App() {
  const [businessId, setBusinessId] = useState(
    localStorage.getItem("businessId")
  );

  const handleLoginSuccess = (id) => {
    localStorage.setItem("businessId", id);
    setBusinessId(id);
  };

  return (
    
      <Routes>

        {/* Login */}
        <Route
          path="/"
          element={
            businessId ? (
              <Navigate to="/customers" />
            ) : (
              <Login onLoginSuccess={handleLoginSuccess} />
            )
          }
        />

        {/* Customers List */}
        <Route
          path="/customers"
          element={
            businessId ? (
              <Layout>
                <Customers />
              </Layout>
            ) : (
              <Navigate to="/" />
            )
          }
        />

        {/* Customer Detail */}
        <Route
          path="/customers/:id"
          element={
            businessId ? (
              <Layout>
                <CustomerDetail />
              </Layout>
            ) : (
              <Navigate to="/" />
            )
          }
        />

        {/* Placeholder Invoices */}
        <Route
          path="/invoices"
          element={
            businessId ? (
              <Layout>
                <h2>Invoices Page (Coming Next)</h2>
              </Layout>
            ) : (
              <Navigate to="/" />
            )
          }
        />

        {/* Placeholder Reports */}
        <Route
          path="/reports"
          element={
            businessId ? (
              <Layout>
                <h2>Reports Page (Coming Next)</h2>
              </Layout>
            ) : (
              <Navigate to="/" />
            )
          }
        />

      </Routes>
  
  );
}

export default App;