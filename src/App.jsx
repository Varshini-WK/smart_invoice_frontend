import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Customers from "./pages/Customers";
import CustomerDetail from "./pages/CustomerDetail";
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
<Route
        path="/"
        element={businessId ? <Navigate to="/customers" /> : <Login onLoginSuccess={handleLoginSuccess} />}
      />

        <Route
          path="/customers"
          element={businessId ? <Customers /> : <Navigate to="/" />}
        />

        <Route
          path="/customers/:id"
          element={businessId ? <CustomerDetail /> : <Navigate to="/" />}
        />
      </Routes>
  );
}

export default App;