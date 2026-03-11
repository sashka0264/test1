import { Routes, Route, Navigate } from 'react-router-dom';
import Step1PersonalInfo from './components/Step1PersonalInfo';
import Step2Address from './components/Step2Address';
import Step3Loan from './components/Step3Loan';

function App() {
  return (
    <Routes>
      <Route path="/step1" element={<Step1PersonalInfo />} />
      <Route path="/step2" element={<Step2Address />} />
      <Route path="/step3" element={<Step3Loan />} />
      <Route path="*" element={<Navigate to="/step1" replace />} />
    </Routes>
  );
}

export default App;
