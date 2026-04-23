function EMRIntegration() {
  return (
    <div className="dashboard-page">
      <div className="card full-width">
        <h1>🔗 EMR Integration</h1>

        <p>
          Seamlessly integrate MediAssist clinical decision support
          into your existing Electronic Medical Records system
          via our secure API.
        </p>

        <h2>🏗 Integration Architecture</h2>

        <div className="card">
          <p><b>Your EMR System</b></p>
          <p>Epic, Cerner, etc.</p>

          <p><b>MediAssist AI</b></p>
          <p>Decision Support API</p>

          <p><b>EMR Display</b></p>
          <p>Recommendations shown</p>
        </div>

        <div className="card">
          <p><b>No Data Storage</b></p>
          <p>
            Patient data is processed in real-time and never
            stored on our servers.
          </p>

          <p><b>Read-Only Results</b></p>
          <p>
            API returns recommendations only. No write access
            to patient records.
          </p>

          <p><b>EMR Source of Truth</b></p>
          <p>
            Your EMR remains the authoritative source for all
            patient data.
          </p>
        </div>

        <button className="analyze-btn">
          Request API Access
        </button>
      </div>
    </div>
  );
}

export default EMRIntegration;