import { useNavigate } from "react-router-dom";
import "./RoleSelection.css";

function RoleSelection() {
  const navigate = useNavigate();

  return (
    <div className="role-container">
      <div className="role-card">

        <h1>MediSync</h1>
        <h2>Select Your Role</h2>

        <button onClick={() => navigate("/register")}>
          👤 Patient
        </button>

        <button onClick={() => navigate("/doctor")}>
          👨‍⚕️ Doctor
        </button>

        <button onClick={() => navigate("/pharmacy")}>
          💊 Pharmacy
        </button>

      </div>
    </div>
  );
}

export default RoleSelection;