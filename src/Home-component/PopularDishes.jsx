import React from "react";
import { Link } from "react-router-dom";
function PopularDishes () {
     const Dishes = [
    {
      NAME: "Chiken Fried Rice",
      DEC: "The registration fee",
      RS: "$100.99",
      IMAGE: "Rice.png",
    },
    {
      NAME: "Chiken Pizza",
      DEC: "The registration fee",
      RS: "$26.00",
      IMAGE: "chiken_Pizza.png",
    },
    {
      NAME: "Chiken leg piece",
      DEC: "The registration fee",
      RS: "$20.99",
      IMAGE: "leg_piece.png",
    },
    {
      NAME: "Egg Cucumber",
      DEC: "The registration fee",
      RS: "$28.00",
      IMAGE: "egg_chacumbar.png",
    },
    {
      NAME: "Chiken Noodles",
      DEC: "The registration fee",
      RS: "$39.00",
      IMAGE: "pasta.jpg",
    },
  ];

    return (
        <div>
 <div className="mt-20 mb-5">
        <h2 className="text-center font-bold  mt-5 text-orange-500 mb-5">
          POPULAR DISHES
        </h2>
        <h1 className="text-center font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl">
          Best selling Dishes
        </h1>
      </div>

      {/* image  */}
      <div className="w-full flex justify-center ">
        <div className="mx-auto  max-w-7xl p-10 ">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 max-w-6xl mx-auto gap-20 ">
            {Dishes.map((D, index) => (
              <div
                key={index}
                className="border group overflow-hidden border-gray-300 p-4 w-60 text-center h-[300px] rounded-4xl hover:bg-[url('bg_image5.jpg')] hover:text-white transition-all duration-300  "
              >
                <img src={D.IMAGE} alt="img" className="ml-5" />
                <div className="p-2">
                  <h2 className="text-2xl font-medium">{D.NAME}</h2>
                  <h1 className="text-gray-500 ">{D.DEC}</h1>
                  <h3 className="text-xl mt-2 font-bold text-red-500">
                    {D.RS}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="text-center ">
        <button className="relative overflow-hidden group text-white mt-2  px-6 py-3 bg-red-600 cursor-pointer mb-10  ">
          <span className="absolute  top-0 left-0 w-full h-1/2 transform translate-x-full bg-orange-500 group-hover:translate-x-0 transition-transform duration-500  "></span>
          <span className="absolute bottom-0 left-0 w-full h-1/2 transform -translate-x-full bg-orange-500 group-hover:translate-x-0 transition-transform duration-500"></span>
          <span className="relative transition-colors duration-300 ">
            <Link to="Menu">VIEW ALL ITEM →</Link>
          </span>
        </button>
      </div>


        </div>
    )
}
export default  PopularDishes;