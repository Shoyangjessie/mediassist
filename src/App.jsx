import ResetPassword from "./pages/ResetPassword";
import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Welcome from "./pages/Welcome";
import PatientInfo from "./pages/PatientInfo";
import Dashboard from "./pages/Dashboard";
import EMRIntegration from "./pages/EMRIntegration";
import PreviousCases from "./pages/PreviousCases";
import Signup from "./pages/Signup";
function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/reset-password" element={<ResetPassword />} />
      <Route path="/welcome" element={<Welcome />} />
      <Route path="/patient-info" element={<PatientInfo />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/emr-integration" element={<EMRIntegration />} />
      <Route path="/previous-cases" element={<PreviousCases />} />
      <Route path="/signup" element={<Signup />} />
    </Routes>
  );
}

export default App;