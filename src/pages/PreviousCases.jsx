import { useEffect, useState } from "react";

function PreviousCases() {
  const [cases, setCases] = useState([]);

  useEffect(() => {
    const storedCases =
      JSON.parse(localStorage.getItem("cases")) || [];
    setCases(storedCases);
  }, []);

  return (
    <div className="dashboard-page">
      <header className="dashboard-header">
        <h1>📋 Previous Patient Cases</h1>
        <p>Review past diagnosis sessions</p>
      </header>

      {cases.length === 0 ? (
        <p>No cases saved yet.</p>
      ) : (
        cases.map((c, index) => (
          <div className="card" key={index}>
            <h3>👤 Patient: {c.patient}</h3>
            <p>📝 Symptoms: {c.symptoms}</p>
            <p>🧠 Diagnosis: {c.diagnosis}</p>
            <p>🧪 Tests: {c.tests.join(", ")}</p>
            <p>📅 Date: {c.date}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default PreviousCases;