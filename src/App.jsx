import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Dashboard from './routes/Dashboard';
import DataExplorer from './routes/DataExplorer';
import ModelPerformance from './routes/ModelPerformance';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Dashboard />} />
        <Route path="data" element={<DataExplorer />} />
        <Route path="models" element={<ModelPerformance />} />
        <Route path="settings" element={<div className="p-4 text-slate-400">Settings page placeholder</div>} />
        <Route path="*" element={<div className="p-4 text-slate-400">404 - Page Not Found</div>} />
      </Route>
    </Routes>
  );
}

export default App;
