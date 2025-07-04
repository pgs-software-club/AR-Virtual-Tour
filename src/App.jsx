// src/App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./components/Home";
import VirtualTour from "./components/VirtualTour";

// import Result from "./components/Result"; // will be created later

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/play" element={<VirtualTour />} />
        {/* <Route path="/result" element={<Result />} /> */}
      </Routes>
    </Router>
  );
}

export default App;
