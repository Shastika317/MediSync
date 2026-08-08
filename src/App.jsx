import { Routes, Route } from "react-router-dom";

import RoleSelection from "./pages/RoleSelection";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Appointment from "./pages/Appointment";
import Token from "./pages/Token";
import Queue from "./pages/Queue";
import DoctorDashboard from "./pages/DoctorDashboard";
import AISummary from "./pages/AISummary";
import PharmacyDashboard from "./pages/PharmacyDashboard";
import Notification from "./pages/Notification";

function App() {
  return (
    <Routes>

      {/* Role Selection */}
      <Route path="/" element={<RoleSelection />} />

      {/* Patient */}
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/appointment" element={<Appointment />} />
      <Route path="/token" element={<Token />} />
      <Route path="/queue" element={<Queue />} />

      {/* Doctor */}
      <Route path="/doctor" element={<DoctorDashboard />} />

      {/* AI Summary */}
      <Route path="/summary" element={<AISummary />} />

      {/* Pharmacy */}
      <Route path="/pharmacy" element={<PharmacyDashboard />} />

      {/* Notification */}
      <Route path="/notification" element={<Notification />} />

    </Routes>
  );
}

export default App;