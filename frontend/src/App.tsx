import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import { AuthProvider, useAuth } from "./context/AuthContext";
import Challans from "./pages/Challans";
import StockMovements from "./pages/StockMovements";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Customers from "./pages/Customers";
import Products from "./pages/Products";

import Layout from "./components/layout/Layout";

import "./index.css";

function Protected({
  children
}: {
  children: React.ReactNode;
}) {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return <Layout>{children}</Layout>;
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route
            path="/login"
            element={<Login />}
          />

          <Route
            path="/"
            element={
              <Protected>
                <Dashboard />
              </Protected>
            }
          />

          <Route
  path="/customers"
  element={
    <Protected>
      <Customers />
    </Protected>
  }
/>

<Route
  path="/products"
  element={
    <Protected>
      <Products />
    </Protected>
  }
/>

<Route
  path="/challans"
  element={
    <Protected>
      <Challans />
    </Protected>
  }
/>

<Route
  path="/stock-movements"
  element={
    <Protected>
      <StockMovements />
    </Protected>
  }
/>
          <Route
            path="*"
            element={
              <Navigate to="/" replace />
            }
          />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}