import React, { useRef } from "react";
import { Route, Routes } from "react-router-dom";
import Home from "./assets/pages/Home";
import Projects from "./assets/pages/Projects";
import Agence from "./assets/pages/Agence";
import Contact from "./assets/pages/Contact";
import Blogue from "./assets/pages/Blogue";
import Navbar from "./assets/components/Navigation/Navbar";
import NavFullPage from "./assets/components/Navigation/NavFullPage";

function App() {
  return (
    <div>
      <Navbar />
      <NavFullPage />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/agence" element={<Agence />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/blogue" element={<Blogue />} />
      </Routes>
    </div>
  );
}

export default App;
