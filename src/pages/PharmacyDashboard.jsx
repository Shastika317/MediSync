import "./PharmacyDashboard.css";
import { useNavigate } from "react-router-dom";

function PharmacyDashboard() {

  const navigate = useNavigate();

  const appointment = JSON.parse(localStorage.getItem("appointment"));

  const medicineReady = () => {

    localStorage.setItem("medicineStatus", "Ready");

    alert("Medicine is Ready for Collection!");

    navigate("/notification");
  };

  return (
    <div className="pharmacy-container">

      <div className="pharmacy-card">

        <h1>💊 Pharmacy Dashboard</h1>

        <h2>Patient Details</h2>

        <p><strong>Patient :</strong> {appointment?.patient}</p>

        <p><strong>Hospital :</strong> {appointment?.hospital}</p>

        <p><strong>Doctor :</strong> {appointment?.doctor}</p>

        <p><strong>Date :</strong> {appointment?.date}</p>

        <p><strong>Time :</strong> {appointment?.time}</p>

        <hr />

        <h2>Prescription</h2>

        <ul>
          <li>💊 Paracetamol 650mg</li>
          <li>💊 Vitamin C Tablet</li>
          <li>💊 Cough Syrup</li>
          <li>💊 ORS Powder</li>
        </ul>

        <button onClick={medicineReady}>
          Mark Medicines Ready
        </button>

      </div>

    </div>
  );
}

export default PharmacyDashboard;