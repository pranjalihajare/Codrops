import React from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import useScroll from "./hooks/useScroll";

export default function App() {
  const scrollY = useScroll();
  const isScrolled = scrollY > 50;

  return (
    <div className="min-h-screen bg-white text-black font-['Inter']">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@100..900&display=swap');
      `}</style>

      {/* Navbar */}
      <Navbar isScrolled={isScrolled} />

      {/* Main Content */}
      <Home />

      {/* Footer */}
      <footer className="fixed bottom-0 left-0 right-0 z-10 bg-white border-t border-gray-100 p-4 text-xs md:text-sm font-semibold uppercase tracking-widest">
        
        {/* 🔥 Removed max-w-7xl + mx-auto */}
        <div className="flex justify-between w-full px-4">
          <span className="text-gray-600">made by @codrops</span>

          <a href="#" className="hover:text-red-500 transition">
            all demos
          </a>
        </div>

      </footer>
    </div>
  );
}
