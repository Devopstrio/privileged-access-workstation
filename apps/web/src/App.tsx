import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import DashboardLayout from './layouts/DashboardLayout';
import PAWDashboard from './pages/PAWDashboard';

const Placeholder = ({ name }: { name: string }) => (
  <div className="bg-slate-900 border border-slate-800 p-8 rounded-2xl">
    <h2 className="text-xl font-bold text-white mb-2">{name}</h2>
    <p className="text-slate-400">The PAW management engine is currently synchronizing zero-trust posture with the global identity provider. This module will be available shortly.</p>
  </div>
);

function App() {
  return (
    <Router>
      <DashboardLayout>
        <Routes>
          <Route path="/" element={<PAWDashboard />} />
          <Route path="/sessions" element={<Placeholder name="Live Session Monitor" />} />
          <Route path="/requests" element={<Placeholder name="JIT Access Requests" />} />
          <Route path="/jit" element={<Placeholder name="JIT Elevation Workflows" />} />
          <Route path="/audit" element={<Placeholder name="Real-time Command Audit" />} />
          <Route path="/policies" element={<Placeholder name="PAW Security Policies" />} />
          <Route path="/risk" element={<Placeholder name="Privileged Access Risk Scoring" />} />
          <Route path="/hardening" element={<Placeholder name="Endpoint Hardening Status" />} />
          <Route path="/logs" element={<Placeholder name="Historical Audit Logs" />} />
          <Route path="/settings" element={<Placeholder name="Platform Admin Settings" />} />
        </Routes>
      </DashboardLayout>
    </Router>
  );
}

export default App;
