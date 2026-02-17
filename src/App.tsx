
import { Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import DashboardLayout from './components/DashboardLayout';
import Dashboard from './pages/Dashboard';
import Assessments from './pages/Assessments';
import History from './pages/History';
import Results from './pages/Results';
import TestChecklist from './pages/TestChecklist';
import Ship from './pages/Ship';
import Proof from './pages/Proof';
import { RBStepPage } from './pages/rb/RBStepPage';
import { RBProofPage } from './pages/rb/RBProofPage';
import { Practice, Resources, Profile } from './pages/Placeholders';

// Project 3 AI Resume Builder Imports
import { ResumeProvider } from './context/ResumeContext';
import { ResumeLayout } from './components/Resume/ResumeLayout';
import { BuilderPage } from './pages/BuilderPage';
import { PreviewPage } from './pages/PreviewPage';
import { ProofPage } from './pages/ProofPage';

function App() {
  return (
    <ResumeProvider>
      <Routes>
        {/* Public Route */}
        <Route path="/" element={<LandingPage />} />

        {/* AI Resume Builder Skeleton Routes */}
        <Route element={<ResumeLayout />}>
          <Route path="/builder" element={<BuilderPage />} />
          <Route path="/preview" element={<PreviewPage />} />
          <Route path="/proof" element={<ProofPage />} />
        </Route>

        {/* Dashboard Protected Routes (Existing PlatePrep) */}
        <Route element={<DashboardLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/practice" element={<Practice />} />
          <Route path="/assessments" element={<Assessments />} />
          <Route path="/history" element={<History />} />
          <Route path="/results/:id" element={<Results />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/profile" element={<Profile />} />

          {/* PRP Finalization Steps */}
          <Route path="/prp/07-test" element={<TestChecklist />} />
          <Route path="/prp/08-ship" element={<Ship />} />
          <Route path="/prp/proof" element={<Proof />} />

          {/* Project 3 Build Track Routes */}
          <Route path="/rb/:step" element={<RBStepPage />} />
          <Route path="/rb/proof" element={<RBProofPage />} />
        </Route>

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </ResumeProvider>
  );
}

export default App;
