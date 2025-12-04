import React from "react";
import "./App.css";
import HeroSection from "./components/sections/hero-section";
import Navbar from "./components/shares/navbar";

function App() {
  return (
    <main>
      <header>
        <Navbar />
      </header>
      <React.Fragment>
        <HeroSection />
      </React.Fragment>
    </main>
  );
}

export default App;
