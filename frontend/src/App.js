import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Placeholder components
function Home() {
  return <h1>Welcome to Task Management App</h1>;
}

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path='/' element={<Home />} />
        {/* Additional routes will be added here */}
      </Routes>
    </Router>
  );
}
