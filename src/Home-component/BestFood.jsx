 import React from "react";

 function BestFood () {
    const sec = [
    {
      name: "Egg and Cucumber",
      img: "egg_chacumbar.png",
      dec: "The Registration Fee",
      Rs: "$28.00",
    },
    {
      name: "Chicken Leg Piece",
      img: "leg_piece.png",
      dec: "The Registration Fee",
      Rs: "$20.99",
    },
    {
      name: "Chicken Fried Rice",
      img: "Rice.png",
      dec: "The Registration Fee",
      Rs: "$100.00",
    },
    {
      name: "Chicken Pizza",
      img: "chiken_Pizza.png",
      dec: "The Registration Fee",
      Rs: "$26.00",
    },
  ];

    return (
        <div>
             <div className="text-center mt-10 text-red-600 ">
        <h1>Best Food</h1>
      </div>
      <div className="mx-auto max-w-7xl p-24">
        <div className="max-w-6xl grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10">
          {sec.map((I, index) => (
            <div key={index} className=" overflow-hidden  w-full  ">
              <div>
                <img
                  src={I.img}
                  alt="img"
                  className=" ml-2 px-6 py-2  hover:scale-105 transition-all duration-300"
                />
              </div>
              <div className="text-center">
                <h1 className="font-stretch-condensed text-2xl ">{I.name}</h1>
                <h2 className="text-gray-500">{I.dec}</h2>
                <h1 className="text-red-600 font-bold text-2xl">{I.Rs}</h1>
              </div>
            </div>
          ))}
        </div>
      </div>
        </div>
    )
 }
 export default BestFood;