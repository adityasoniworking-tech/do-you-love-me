import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './components/Home';
import Proposal from './components/Proposal';
import Poetry from './components/Poetry';
import Surprise from './components/Surprise';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/proposal" element={<Proposal />} />
        <Route path="/poetry" element={<Poetry />} />
        <Route path="/surprise" element={<Surprise />} />
      </Routes>
    </Router>
  );
}

export default App;
