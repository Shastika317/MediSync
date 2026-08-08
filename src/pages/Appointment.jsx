import "./Appointment.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Appointment() {
  const navigate = useNavigate();

  const [patient, setPatient] = useState("Shasti");
  const [location, setLocation] = useState("");
  const [hospital, setHospital] = useState("");
  const [department, setDepartment] = useState("");
  const [doctor, setDoctor] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  const bookAppointment = () => {
    if (
      !patient ||
      !location ||
      !hospital ||
      !department ||
      !doctor ||
      !date ||
      !time
    ) {
      alert("Please fill all the details.");
      return;
    }

    const tokenNo = Math.floor(Math.random() * 100) + 1;

    const appointment = {
      patient,
      location,
      hospital,
      department,
      doctor,
      date,
      time,
      token: "A-" + tokenNo,
      currentToken: "A-" + Math.max(1, tokenNo - 5),
      patientsAhead: 5,
      waitingTime: "30 Minutes",
    };

    localStorage.setItem("appointment", JSON.stringify(appointment));

    alert("Appointment Booked Successfully!");

    navigate("/token");
  };

  return (
    <div className="appointment-container">
      <div className="appointment-card">

        <h1>📅 Book Appointment</h1>

        <label>Patient Name</label>
        <input
          type="text"
          value={patient}
          onChange={(e) => setPatient(e.target.value)}
        />

        <label>Select Location</label>
        <select
          value={location}
          onChange={(e) => {
            setLocation(e.target.value);
            setHospital("");
          }}
        >
          <option value="">-- Select Location --</option>
          <option>Coimbatore</option>
          <option>Chennai</option>
          <option>Madurai</option>
          <option>Salem</option>
          <option>Tiruppur</option>
        </select>

        <label>Select Hospital</label>
        <select
          value={hospital}
          onChange={(e) => setHospital(e.target.value)}
        >
          <option value="">-- Select Hospital --</option>

          {location === "Coimbatore" && (
            <>
              <option>PSG Hospitals</option>
              <option>KG Hospital</option>
              <option>Ganga Hospital</option>
              <option>Royal Care Hospital</option>
            </>
          )}

          {location === "Chennai" && (
            <>
              <option>Apollo Hospital</option>
              <option>MIOT Hospital</option>
              <option>Fortis Malar Hospital</option>
              <option>SIMS Hospital</option>
            </>
          )}

          {location === "Madurai" && (
            <>
              <option>Meenakshi Mission Hospital</option>
              <option>Apollo Speciality Hospital</option>
              <option>Velammal Hospital</option>
            </>
          )}

          {location === "Salem" && (
            <>
              <option>Manipal Hospital</option>
              <option>SKS Hospital</option>
            </>
          )}

          {location === "Tiruppur" && (
            <>
              <option>Tiruppur Government Hospital</option>
              <option>Aravind Hospital</option>
            </>
          )}
        </select>

        <label>Select Department</label>
        <select
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
        >
          <option value="">-- Select Department --</option>
          <option>General Medicine</option>
          <option>Cardiology</option>
          <option>Orthopedics</option>
          <option>Dermatology</option>
          <option>Pediatrics</option>
          <option>Neurology</option>
        </select>

        <label>Select Doctor</label>
        <select
          value={doctor}
          onChange={(e) => setDoctor(e.target.value)}
        >
          <option value="">-- Select Doctor --</option>

          {department === "General Medicine" && (
            <>
              <option>Dr. Priya</option>
              <option>Dr. Rahul</option>
            </>
          )}

          {department === "Cardiology" && (
            <>
              <option>Dr. Arun</option>
              <option>Dr. Naveen</option>
            </>
          )}

          {department === "Orthopedics" && (
            <>
              <option>Dr. Karthik</option>
              <option>Dr. Sanjay</option>
            </>
          )}

          {department === "Dermatology" && (
            <>
              <option>Dr. Divya</option>
              <option>Dr. Keerthana</option>
            </>
          )}

          {department === "Pediatrics" && (
            <>
              <option>Dr. Meena</option>
              <option>Dr. Lakshmi</option>
            </>
          )}

          {department === "Neurology" && (
            <>
              <option>Dr. Kumar</option>
              <option>Dr. Harish</option>
            </>
          )}
        </select>

        <label>Select Date</label>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        <label>Select Time</label>
        <input
          type="time"
          value={time}
          onChange={(e) => setTime(e.target.value)}
        />

        <button onClick={bookAppointment}>
          Confirm Appointment
        </button>

      </div>
    </div>
  );
}

export default Appointment;