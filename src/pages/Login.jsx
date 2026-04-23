import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [doctorName, setDoctorName] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  // 🔓 LOGIN FUNCTION (CLEAN)
  const handleLogin = () => {
    if (!doctorName || !password) {
      setError("Please fill all fields");
      return;
    }

    const storedUser = JSON.parse(localStorage.getItem("doctor"));

    if (!storedUser) {
      setError("No account found. Please sign up first.");
      return;
    }

    if (
      doctorName === storedUser.doctorName &&
      password === storedUser.password
    ) {
      navigate("/welcome", { state: { doctorName } });
    } else {
      setError("Incorrect name or password");
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">

        <div className="logo-section">
          <h1>🏥 MEDIASSIST</h1>
          <p>Clinical Diagnosis Support System</p>
        </div>

        <input
          type="text"
          placeholder="Enter Doctor Name"
          value={doctorName}
          onChange={(e) => setDoctorName(e.target.value)}
        />

        <div className="password-box">
          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <p style={{ color: "red", fontSize: "14px" }}>
          {error}
        </p>

        <Link to="/reset-password" className="forgot-link">
          Forgot Password?
        </Link>

        <br /><br />

        <button onClick={handleLogin}>
          Doctor Login
        </button>

        <p style={{ marginTop: "10px", fontSize: "14px" }}>
          Don't have an account?{" "}
          <Link to="/signup">Sign Up</Link>
        </p>

      </div>
    </div>
  );
}

export default Login;