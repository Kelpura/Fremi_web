import { useState, useEffect } from "react";

// pages
import Fremi from "./pages/Fremi";




export default function App() {

  // Dark Mode State
   const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem("fremi-theme");
    if (saved) return saved === "dark";

    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  //Toggle Dark Mode State
  useEffect(() => {
    const html = document.documentElement;
    if (darkMode) {
      html.classList.add("dark");
      localStorage.setItem("fremi-theme", "dark");
    } else {
      html.classList.remove("dark");
      localStorage.setItem("fremi-theme", "light");
    }
  }, [darkMode]);

  //Main Fremi Page
    return <Fremi darkMode={darkMode} setDarkMode={setDarkMode} />;
}


