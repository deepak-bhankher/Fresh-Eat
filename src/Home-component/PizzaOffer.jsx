import React from "react";
import { Link } from "react-router-dom";
function PizzaOffer () {
    return (
        <div>

             <section
        className="min-h-screen bg-cover bg-center flex flex-col-reverse lg:flex-row items-center md:px-12 mt-20 gap-10"
        style={{ backgroundImage: "url('/pizzabg_img.png')" }}
      >
        <div className="max-w-xl items-start text-left ">
          <p className="text-red-600 font-bold text-lg sm:text-xl ">
            WELCOME FRESHEAT
          </p>
          <h1 className="mt-2 text-2xl sm:text-3xl md:text-4xl lg:text-5xl  font-bold text-white">
            TODAY SPACIAL FOOD
          </h1>
          <h2 className=" text-xl sm:text-2xl mt-4 font-bold text-orange-500">
            limits Time Offer
          </h2>
          <button className=" relative overflow-hidden group  text-white bg-red-600 px-6 py-3 mt-5 mb-10    self-start  cursor-pointer">
            <span className="absolute bg-orange-500 top-0 left-0 w-full h-1/2 transition-transform translate-x-full group-hover:translate-x-0 duration-500"></span>
            <span className="absolute bg-orange-500 bottom-0 left-0 w-full h-1/2 transition-transform -translate-x-full group-hover:translate-x-0 duration-500"></span>
            <span className="relative transition-colors"><Link to="/Contact">ORDER NOW →</Link></span>
          </button>
        </div>
        <div className="flex justify-center w-full">
          <img
            src="pizza.png "
            alt="pizza"
            className="w-[200px] sm:w-[300px] md:w-[400px] lg:w-[500px]  animate-[movelr_2s_ease-in-out_infinite]"
          />
        </div>
      </section>
        </div>
    )
}
export default PizzaOffer