import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";


import { LandingPage } from "./pages/LandingPage";
import { Dashboard } from "./pages/Dashboard";
import { Login } from "./pages/Login";
import { Register } from "./pages/Register";
import { ForgotPassword } from "./pages/ForgotPassword";
import { AIProcessing } from "./pages/AIProcessing";
import { UploadPaper } from "./pages/UploadPaper";
import { Analysis } from "./pages/Analysis";
import { AnalysisReport } from "./pages/AnalysisReport";
import { History } from "./pages/History";
import { Profile } from "./pages/Profile";
import { AIChat } from "./pages/AIChat";
import { Summaries } from "./pages/Summaries";
import { Reports } from "./pages/Reports";
import { DashboardLayout } from "./components/DashboardLayout";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          
          {/* Shared Layout Workspace */}
          <Route element={<DashboardLayout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/upload" element={<UploadPaper />} />
            <Route path="/analysis" element={<Analysis />} />
            <Route path="/history" element={<History />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/settings" element={<Profile />} />
            <Route path="/chat" element={<AIChat />} />
            <Route path="/summaries" element={<Summaries />} />
            <Route path="/reports" element={<Reports />} />
          </Route>

          <Route path="/processing" element={<AIProcessing />} />
          <Route path="/report/:id" element={<AnalysisReport />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;