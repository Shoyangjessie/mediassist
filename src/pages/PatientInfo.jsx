import { useState } from "react";
import { useNavigate } from "react-router-dom";

function PatientInfo() {
  const navigate = useNavigate();

  // ✅ STATE (ONLY REQUIRED ADDITIONS)
  const [patientName, setPatientName] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [weight, setWeight] = useState("");
  const [temperature, setTemperature] = useState("");
  const [bloodPressure, setBloodPressure] = useState("");
  const [allergy, setAllergy] = useState(""); // optional

  return (
    <div className="patient-page">
      <div className="patient-card">
        <h1>👤 New Patient Assessment</h1>
        <p>Enter patient details before diagnosis</p>

        <div className="form-row">
          <label>Patient Name:</label>
          <input
            type="text"
            value={patientName}
            onChange={(e) => setPatientName(e.target.value)}
          />
        </div>

        <div className="form-row">
          <label>Age:</label>
          <input
            type="number"
            value={age}
            onChange={(e) => setAge(e.target.value)}
          />
        </div>

        <div className="form-row">
          <label>Sex / Gender:</label>
          <input
            type="text"
            value={gender}
            onChange={(e) => setGender(e.target.value)}
          />
        </div>

        <div className="form-row">
          <label>Weight:</label>
          <input
            type="text"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
          />
        </div>

        <div className="form-row">
          <label>Temperature:</label>
          <input
            type="text"
            value={temperature}
            onChange={(e) => setTemperature(e.target.value)}
          />
        </div>

        <div className="form-row">
          <label>Blood Pressure:</label>
          <input
            type="text"
            value={bloodPressure}
            onChange={(e) => setBloodPressure(e.target.value)}
          />
        </div>

        <div className="form-row">
          <label>Allergy (Optional):</label>
          <input
            type="text"
            value={allergy}
            onChange={(e) => setAllergy(e.target.value)}
          />
        </div>

        <button
          className="analyze-btn"
          onClick={() => {
            // ✅ REQUIRED FIELD VALIDATION ONLY
            if (!patientName || !age || !gender || !weight || !temperature || !bloodPressure) {
              alert("Please fill all required fields");
              return;
            }

            // ✅ SAVE DATA
            localStorage.setItem(
              "currentPatient",
              JSON.stringify({
                name: patientName,
                age,
                gender,
                weight,
                temperature,
                bloodPressure,
                allergy,
              })
            );

            // navigate
            navigate("/dashboard");
          }}
        >
          Proceed to Diagnosis
        </button>
      </div>
    </div>
  );
}

export default PatientInfo;