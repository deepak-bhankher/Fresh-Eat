import React from "react";
import { Link } from "react-router-dom";
function Fourth_section (){
    return (
           <div>
 <div className="mt-10 border border-gray-200 P-5 shadow-2xl">
        <h3 className="text-center font-bold text-orange-500 mb-5 mt-5">
          About US
        </h3>
        <h1 className="text-center text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-5">
          Variety of flavours from
          <br className="hidden sm:block" /> american cuisine
        </h1>
        <p className="text-gray-500 text-center text-sm sm:text-base md:text-lg mx-auto max-w-3xl ">
          It is a long established fact that a reader will be distracted the
          readable content
          <br /> of a page when looking at layout the point established fact
          that
        </p>
        <div className="text-center mt-5">
          <button className=" mb-10 relative overflow-hidden group border border-red-600 px-6 py-3 mx-auto bg-red-600 text-white cursor-pointer">
            <span className="absolute top-0 left-0 w-full h-1/2 bg-gray-700 translate-x-full transform group-hover:translate-x-0 transition-transform duration-500 "></span>
            <span className="absolute bottom-0 left-0 w-full h-1/2 bg-gray-700 -translate-x-full transform group-hover:translate-x-0 transition-transform duration-500 "></span>
            <span className="relative transition-colors"><Link to="/Contact">ORDER NOW →</Link></span>{" "}
          </button>
        </div>
      </div>

        </div>
    )
}
export default Fourth_section;