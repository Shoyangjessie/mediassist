import { useState } from "react";
import { useNavigate } from "react-router-dom";

function ResetPassword() {
  const navigate = useNavigate();

  const [newPassword, setNewPassword] = useState("");
  const [message, setMessage] = useState("");

  const isStrongPassword = (pwd) => {
    return (
      pwd.length >= 8 &&
      /[A-Z]/.test(pwd) &&
      /[0-9]/.test(pwd) &&
      /[@]/.test(pwd)
    );
  };

  const handleReset = () => {
    const storedUser = JSON.parse(localStorage.getItem("doctor"));

    if (!storedUser) {
      setMessage("No account found.");
      return;
    }

    if (!isStrongPassword(newPassword)) {
      setMessage("Weak password! Use 8+ chars, A-Z, 0-9, @");
      return;
    }

    // ✅ FORCE UPDATE
    const updatedUser = {
      ...storedUser,
      password: newPassword,
    };

    localStorage.setItem("doctor", JSON.stringify(updatedUser));

    setMessage("Password reset successful!");

    setTimeout(() => {
      navigate("/"); // ✅ FIXED HERE
    }, 800);
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>🔒 Reset Password</h2>

        <input
          type="password"
          placeholder="Enter New Password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
        />

        <p style={{ color: "red" }}>{message}</p>

        <button onClick={handleReset}>
          Reset Password
        </button>
      </div>
    </div>
  );
}

export default ResetPassword;