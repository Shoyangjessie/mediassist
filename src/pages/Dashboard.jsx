import { useState } from "react";
import Sidebar from "../components/Sidebar";

function Dashboard() {
  // 👇 GET PATIENT SAFELY FROM LOCALSTORAGE
  const patient = JSON.parse(localStorage.getItem("currentPatient"));
  const patientName = patient?.name || "Unknown Patient";

  // 👇 GET DOCTOR NAME
  const doctorName = localStorage.getItem("doctorName") || "Doctor";

  const [symptoms, setSymptoms] = useState("");

  const [diagnosis, setDiagnosis] = useState([
    "1. Malaria — 80%",
    "2. Typhoid — 15%",
    "3. Viral Infection — 5%",
  ]);

  const [questions, setQuestions] = useState([
    "Does the patient have chills?",
    "Any recent travel history?",
    "Presence of vomiting?",
  ]);

  const [tests, setTests] = useState([
    "mRDT",
    "FBP",
    "Urinalysis",
  ]);

  const [evidence, setEvidence] = useState(
    "According to Tanzania STG, the suggested differential diagnoses are based on symptom patterns."
  );

  const [summary, setSummary] = useState("");

  const analyzeSymptoms = () => {
    const input = symptoms.toLowerCase();

    let topDiagnosis = "";
    let selectedTests = [];

    // 🧠 SIMPLE AI LOGIC
    if (input.includes("fever") && input.includes("headache")) {
      setDiagnosis([
        "1. Malaria — 85%",
        "2. Typhoid — 10%",
        "3. Viral Infection — 5%",
      ]);

      setQuestions([
        "Does the patient have chills?",
        "Any mosquito exposure?",
        "Recent travel to malaria-endemic area?",
      ]);

      selectedTests = ["mRDT", "FBP", "Blood Smear"];
      setTests(selectedTests);

      setEvidence("Tanzania STG: Fever with headache strongly suggests malaria.");

      topDiagnosis = "Malaria";
    } else {
      setDiagnosis([
        "1. Further assessment required",
        "2. Please add more symptoms",
      ]);

      setQuestions([
        "Please collect more history",
        "Check vital signs",
      ]);

      selectedTests = ["General Examination"];
      setTests(selectedTests);

      setEvidence("Insufficient clinical evidence.");

      topDiagnosis = "Undetermined";
    }

    // 📝 SUMMARY
    setSummary(
      `Patient: ${patientName}
Symptoms: ${symptoms}
Diagnosis: ${topDiagnosis}
Tests: ${selectedTests.join(", ")}`
    );

    // 💾 SAVE CASE (FIXED)
    const newCase = {
      patient: patientName,   // ✅ FIXED HERE
      doctor: doctorName,
      symptoms: symptoms,
      diagnosis: topDiagnosis,
      tests: selectedTests,
      date: new Date().toLocaleDateString(),
    };

    const existingCases =
      JSON.parse(localStorage.getItem("cases")) || [];

    existingCases.push(newCase);

    localStorage.setItem("cases", JSON.stringify(existingCases));
  };

  return (
    <div className="app-layout">
      <Sidebar />

      <div className="main-content">
        <div className="dashboard-page">

          {/* HEADER */}
          <header className="dashboard-header">
            <h1>🏥 MEDIASSIST Dashboard</h1>
           
          </header>

          {/* GRID */}
          <div className="dashboard-grid">

            <div className="card">
              <h2>📝 Symptoms Input</h2>

              <textarea
                rows="8"
                placeholder="Enter patient symptoms here..."
                value={symptoms}
                onChange={(e) => setSymptoms(e.target.value)}
              ></textarea>

              <button
                className="analyze-btn"
                onClick={analyzeSymptoms}
              >
                Analyze Symptoms
              </button>
            </div>

            <div className="card">
              <h2>🧠 AI Diagnosis Results</h2>
              {diagnosis.map((item, index) => (
                <p key={index}>{item}</p>
              ))}
            </div>

            <div className="card">
              <h2>❓ Follow-up Questions</h2>
              <ul>
                {questions.map((q, index) => (
                  <li key={index}>{q}</li>
                ))}
              </ul>
            </div>

            <div className="card">
              <h2>🧪 Recommended Tests</h2>
              <ul>
                {tests.map((test, index) => (
                  <li key={index}>{test}</li>
                ))}
              </ul>
            </div>

            <div className="card full-width">
              <h2>📚 STG Evidence Panel</h2>
              <p>{evidence}</p>
            </div>

            <div className="card full-width">
              <h2>📝 Patient Summary Report</h2>
              <pre>{summary}</pre>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;