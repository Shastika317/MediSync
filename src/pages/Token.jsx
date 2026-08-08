import "./Token.css";
import { useNavigate } from "react-router-dom";

function Token() {
  const navigate = useNavigate();

  const appointment = JSON.parse(localStorage.getItem("appointment"));

  return (
    <div className="token-container">
      <div className="token-card">
        <h1>✅ Appointment Confirmed</h1>

        <div className="details">
          <p><strong>Patient :</strong> {appointment.patient}</p>
          <p><strong>Hospital :</strong> {appointment.hospital}</p>
          <p><strong>Doctor :</strong> {appointment.doctor}</p>
          <p><strong>Date :</strong> {appointment.date}</p>
          <p><strong>Time :</strong> {appointment.time}</p>
          <p><strong>Your Token :</strong> {appointment.token}</p>
          <p><strong>Current Token :</strong> {appointment.currentToken}</p>
          <p><strong>Patients Ahead :</strong> {appointment.patientsAhead}</p>
          <p><strong>Estimated Waiting :</strong> {appointment.waitingTime}</p>
        </div>

        <button onClick={() => navigate("/queue")}>
          Track Live Queue
        </button>
      </div>
    </div>
  );
}

export default Token;