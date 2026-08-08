import "./Queue.css";

function Queue() {
  const appointment = JSON.parse(localStorage.getItem("appointment"));

  const openMap = () => {
    window.open(
      "https://www.google.com/maps/search/" + appointment.hospital,
      "_blank"
    );
  };

  return (
    <div className="queue-container">
      <div className="queue-card">

        <h1>🏥 Live Queue Tracking</h1>

        <p><strong>Hospital:</strong> {appointment?.hospital}</p>
        <p><strong>Doctor:</strong> {appointment?.doctor}</p>
        <p><strong>Your Token:</strong> {appointment?.token}</p>
        <p><strong>Current Token:</strong> {appointment?.currentToken}</p>
        <p><strong>Patients Ahead:</strong> {appointment?.patientsAhead}</p>
        <p><strong>Estimated Waiting:</strong> {appointment?.waitingTime}</p>

        <button onClick={openMap}>
          📍 View Hospital on Google Maps
        </button>

      </div>
    </div>
  );
}

export default Queue;