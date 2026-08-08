import "./AISummary.css";
import { useNavigate } from "react-router-dom";

function AISummary() {
  const navigate = useNavigate();

  const appointment = JSON.parse(localStorage.getItem("appointment"));

  return (
    <div className="summary-container">
      <div className="summary-card">

        <h1>🤖 AI Health Summary</h1>

        <p><strong>Patient:</strong> {appointment?.patient}</p>
        <p><strong>Doctor:</strong> {appointment?.doctor}</p>
        <p><strong>Hospital:</strong> {appointment?.hospital}</p>

        <h3>Diagnosis</h3>
        <p>Viral Fever</p>

        <h3>Prescription</h3>
        <ul>
          <li>Paracetamol 650 mg</li>
          <li>Vitamin C Tablet</li>
          <li>Drink plenty of water</li>
          <li>Take complete rest</li>
        </ul>

        <h3>AI Summary</h3>

        <p>
          Based on the consultation, the patient appears to have a mild viral
          fever. The prescribed medicines should be taken after food. Stay
          hydrated and get enough rest. If symptoms continue for more than
          three days, revisit the doctor.
        </p>

        <button onClick={() => navigate("/pharmacy")}>
          Send Prescription to Pharmacy
        </button>

      </div>
    </div>
  );
}

export default AISummary;