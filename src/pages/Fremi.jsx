import { useState, useEffect } from "react";


// Components
import Navbar from "./../components/Navbar";
import Footer from "./../components/Footer";

// Sections
import Hero from "./../sections/Hero";
import Services from "./../sections/Services";
import About from "./../sections/About";
import Contact from "./../sections/Contact";

//Styling
import "./../index.css";


export default function Fremi({ darkMode, setDarkMode }) {
    
    return (
         <div style={{ background: "var(--bg-primary)", color: "var(--text-primary)" }}>

      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

      <main>
        <Hero darkMode={darkMode} />
        <Services />
        <About />
        <Contact />
      </main>

      <Footer />
    </div>
    );
}
