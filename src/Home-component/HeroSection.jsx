 import React from "react";
import { Link } from "react-router-dom";
 function HeroSection () {
    return (
        <div>
             <section
        className="min-h-screen bg-cover bg-center flex items-center px-6 md:px-16"
        style={{ backgroundImage: "url('/bg_first.jpg')" }}
      >
        <div className="max-w-7xl ">
          <p className="text-orange-500 text-xl sm:text-2xl md:text-3xl lg:text-4xl text-center sm:text-left  font-semibold tracking-widest mb-3">
            WELCOME FRESHEAT
          </p>
          <h1 className="text-white text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-center sm:text-left font-bold mb-4 ">
            CHICAGO DEEP <br /> BURGUR KING
          </h1>
<div className="flex justify-center  sm:justify-start">
  <button className="bg-red-600 text-white px-6 py-3 overflow-hidden relative group cursor-pointer">
            <span className="absolute top-0 left-0 w-full h-1/2 bg-orange-400 transform translate-x-full group-hover:translate-0 transition-transform duration-500"></span>
            <span className="absolute bottom-0 left-0 w-full h-1/2 bg-orange-400 transform -translate-x-full group-hover:translate-0 transition-transform duration-500"></span>

            <span className="relative  transition-colors duration-300" >
              {" "}
              <Link to= "/Contact">ORDER NOW →</Link>
            </span>
          </button>
</div>
        
        </div>
      </section>
        </div>
    )
 }
 export default HeroSection