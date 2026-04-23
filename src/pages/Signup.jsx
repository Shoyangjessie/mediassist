import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Signup() {
  const navigate = useNavigate();

  const [doctorName, setDoctorName] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const isStrongPassword = (pwd) => {
    return (
      pwd.length >= 8 &&
      /[A-Z]/.test(pwd) &&
      /[0-9]/.test(pwd) &&
      /[@]/.test(pwd)
    );
  };

  const handleSignup = () => {
    if (!doctorName || !password) {
      setError("Fill all fields");
      return;
    }

    if (!isStrongPassword(password)) {
      setError("Weak password");
      return;
    }

    localStorage.setItem(
      "doctor",
      JSON.stringify({ doctorName, password })
    );

    alert("Account created!");

    navigate("/");
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>📝 Create Account</h2>

        <input
          type="text"
          placeholder="Enter Doctor Name"
          value={doctorName}
          onChange={(e) => setDoctorName(e.target.value)}
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <p style={{ color: "red" }}>{error}</p>

        <button onClick={handleSignup}>Sign Up</button>
      </div>
    </div>
  );
}

export default Signup;