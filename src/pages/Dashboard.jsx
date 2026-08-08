import "./Dashboard.css";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  const appointment = JSON.parse(localStorage.getItem("appointment"));

  return (
    <div className="dashboard">

      <nav className="navbar">
        <h2>MediSync</h2>

        {/* <div className="nav-links">
          <a href="#">Dashboard</a>
          <a href="#">Appointments</a>
          <a href="#">Medical Records</a>
          <a href="#">Profile</a>
        </div> */}

        {/* <button className="logout-btn">Logout</button> */}
      </nav>

      <div className="content">

        <h1>Welcome 👋</h1>

        {appointment ? (

          <>
            <div className="cards">

              <div className="card">
                <h3>🎫 Token</h3>
                <p>{appointment.token}</p>
              </div>

              <div className="card">
                <h3>⏳ Waiting Time</h3>
                <p>{appointment.waitingTime}</p>
              </div>

              <div className="card">
                <h3>👨‍⚕️ Current Token</h3>
                <p>{appointment.currentToken}</p>
              </div>

              <div className="card">
                <h3>📅 Appointment</h3>
                <p>{appointment.date}</p>
                <p>{appointment.time}</p>
              </div>

            </div>

            <button
              className="main-btn"
              onClick={() => navigate("/queue")}
            >
              Live Queue Tracking
            </button>

          </>

        ) : (

          <>
            <div className="empty-box">
              <h2>No Appointment Booked</h2>
              <p>Book your appointment to get started.</p>
            </div>

            <button
              className="main-btn"
              onClick={() => navigate("/appointment")}
            >
              Book Appointment
            </button>
          </>

        )}

      </div>

    </div>
  );
}

export default Dashboard;