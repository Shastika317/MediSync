import "./Login.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [login, setLogin] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setLogin({
      ...login,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = () => {
    const storedUser = JSON.parse(localStorage.getItem("user"));

    if (!storedUser) {
      alert("No registered user found. Please register first.");
      navigate("/");
      return;
    }

    if (
      login.email === storedUser.email &&
      login.password === storedUser.password
    ) {
      alert("Login Successful!");
      navigate("/dashboard");
    } else {
      alert("Invalid Email or Password!");
    }
  };

  return (
    <div className="container">
      <div className="left">
        <h1>MediSync</h1>
        <h2>Welcome Back</h2>

        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={login.email}
          onChange={handleChange}
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={login.password}
          onChange={handleChange}
        />

        <button onClick={handleLogin}>
          Login
        </button>

        <p>
          Don't have an account?{" "}
          <span
            onClick={() => navigate("/")}
            style={{ cursor: "pointer", color: "#0d6efd" }}
          >
            Register
          </span>
        </p>
      </div>

      <div className="right">
        <img
          src="https://cdn-icons-png.flaticon.com/512/2785/2785482.png"
          alt="Doctor"
        />
        <h2>Your Health, Our Priority</h2>
      </div>
    </div>
  );
}

export default Login;