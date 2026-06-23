// ============================================================
// AgreementMaker – App Routing
// ============================================================

import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Layout from './components/Layout';
import ContractsPage from './pages/ContractsPage';
import NewContractPage from './pages/NewContractPage';
import ContractDetailPage from './pages/ContractDetailPage';

function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Navigate to="/contracts/new" replace />} />
            <Route path="contracts" element={<ContractsPage />} />
            <Route path="contracts/new" element={<NewContractPage />} />
            <Route path="contracts/:id" element={<ContractDetailPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;
