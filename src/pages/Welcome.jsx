import { useNavigate, useLocation } from "react-router-dom";

function Welcome() {
  const navigate = useNavigate();
  const location = useLocation();

  // ✅ GET NAME FROM LOGIN
  const doctorName = location.state?.doctorName || "Doctor";

  return (
    <div className="welcome-page-new">

      <h1>👩‍⚕️ Welcome Dr. {doctorName}</h1>

      <p className="welcome-subtitle">
        Ready to enhance your clinical workflow
        <br />
        with AI-powered decision support?
      </p>

      <div className="doctor-illustration">
        <img
          src="https://cdn-icons-png.flaticon.com/512/2785/2785482.png"
          alt="Doctor with tablet"
        />
      </div>

      <div className="action-cards">

        <div
          className="action-card"
          onClick={() => navigate("/patient-info")}
        >
          <h2>🩺 Start Using</h2>
          <p>Begin patient assessment</p>
        </div>

        <div
          className="action-card"
          onClick={() => navigate("/emr-integration")}
        >
          <h2>🔗 EMR Mode</h2>
          <p>Connect with hospital EMR</p>
        </div>

      </div>
    </div>
  );
}

export default Welcome;