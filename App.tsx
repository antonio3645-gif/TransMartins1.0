import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Dashboard } from './pages/Dashboard';
import { FreightList } from './pages/FreightList';
import { AddFreight } from './pages/AddFreight';
import { AIAnalyst } from './pages/AIAnalyst';
import { MapPage } from './pages/MapPage';
import { FreightDetail } from './pages/FreightDetail';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/freights" element={<FreightList />} />
          <Route path="/freights/:id" element={<FreightDetail />} />
          <Route path="/add" element={<AddFreight />} />
          <Route path="/assistant" element={<AIAnalyst />} />
          <Route path="/map" element={<MapPage />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;