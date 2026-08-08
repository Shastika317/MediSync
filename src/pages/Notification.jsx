import "./Notification.css";

function Notification() {

  const appointment = JSON.parse(localStorage.getItem("appointment"));
  const medicineStatus = localStorage.getItem("medicineStatus");

  return (
    <div className="notification-container">
      <div className="notification-card">

        <h1>🔔 Notifications</h1>

        <div className="box">
          <h3>✅ Appointment Confirmed</h3>
          <p>Your appointment has been booked successfully.</p>
        </div>

        <div className="box">
          <h3>🩺 Consultation Completed</h3>
          <p>Dr. {appointment?.doctor} has completed your consultation.</p>
        </div>

        <div className="box">
          <h3>🤖 AI Summary Ready</h3>
          <p>Your diagnosis and prescription have been generated.</p>
        </div>

        <div className="box">
          <h3>💊 Medicine Status</h3>
          <p>
            {medicineStatus === "Ready"
              ? "✅ Medicines are Ready for Collection."
              : "⌛ Medicines are being prepared."}
          </p>
        </div>

      </div>
    </div>
  );
}

export default Notification;