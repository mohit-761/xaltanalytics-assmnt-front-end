import { Routes, Route, Navigate } from "react-router-dom";

import Register from "./pages/register";
import Login from "./pages/login";
import EmployeeDashboard from "./pages/employee-dashboard";
import HRDashboard from "./pages/hr-dashboard";
import AdminDashboard from "./pages/admin-dashboard";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/register" />} />

      <Route path="/register" element={<Register />} />

      <Route path="/login" element={<Login />} />

      <Route path="/employee" element={<EmployeeDashboard />} />

      <Route path="/hr" element={<HRDashboard />} />

      <Route path="/admin" element={<AdminDashboard />} />
    </Routes>
  );
}

export default App;