import "./DoctorDashboard.css";
import { useNavigate } from "react-router-dom";

function DoctorDashboard() {
  const navigate = useNavigate();

  const appointment =
    JSON.parse(localStorage.getItem("appointment")) || {};

  return (
    <div className="doctor-container">
      <div className="doctor-card">

        <h1>👨‍⚕️ Doctor Dashboard</h1>

        <p><strong>Patient:</strong> {appointment.patient || "No patient"}</p>
        <p><strong>Hospital:</strong> {appointment.hospital || "-"}</p>
        <p><strong>Doctor:</strong> {appointment.doctor || "-"}</p>
        <p><strong>Date:</strong> {appointment.date || "-"}</p>
        <p><strong>Time:</strong> {appointment.time || "-"}</p>
        <p><strong>Current Token:</strong> {appointment.currentToken || "-"}</p>
        <p><strong>Patient Token:</strong> {appointment.token || "-"}</p>

        <button onClick={() => navigate("/summary")}>
          Complete Consultation
        </button>

      </div>
    </div>
  );
}

export default DoctorDashboard;