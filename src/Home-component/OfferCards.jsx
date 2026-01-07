import React from "react";
import { Link } from "react-router-dom";
function OfferCards () {
      const offer = [
    {
      Name: "ON THIS WEEK",
      Dec: "SPICY FRIED CHICKEN",
      Offer: "limits Time Offer",
      btn: "ORDER NOW →",
      img: "fingers.jpg",
    },
    {
      Name: "WELCOME FRESHEAT",
      Dec: "TODAY SPACIAL FOOD",
      Offer: "limits Time Offer",
      btn: "ORDER NOW →",
      img: "burger.jpg",
    },
    {
      Name: "ON THIS WEEK",
      Dec: "SPECIAL CHICKEN ROLL",
      Offer: "limits Time Offer",
      btn: "ORDER NOW →",
      img: "rol.jpg",
    },
  ];

    return (
        <div>
            
             <div className="mx-auto max-w-7xl px-4 py-10">
        {/* GRID CONTAINER */}
        <div
          className="
    grid 
    grid-cols-1 
    sm:grid-cols-2 
    md:grid-cols-3 
    gap-10 
    place-items-center
  "
        >
          {offer.map((O, index) => (
            <div
              key={index}
              className="
          w-full max-w-sm flex flex-col justify-between border  border-gray-300 p-5 shadow-2xl
        "
            >
              {/* TEXT PART */}
              <div className="space-y-2">
                <p className="font-semibold text-red-600">{O.Name}</p>
                <h1 className="text-2xl font-bold">{O.Dec}</h1>
                <h2 className="text-sm text-orange-500 font-bold ">
                  {O.Offer}
                </h2>

                <button className="relative overflow-hidden group text-white mt-2  px-6 py-3 bg-red-600 cursor-pointer  ">
                  <span className="absolute  top-0 left-0 w-full h-1/2 transform translate-x-full bg-orange-500 group-hover:translate-x-0 transition-transform duration-500  "></span>
                  <span className="absolute bottom-0 left-0 w-full h-1/2 transform -translate-x-full bg-orange-500 group-hover:translate-x-0 transition-transform duration-500"></span>
                  <span className="relative transition-colors duration-300 ">
                    <Link to="/Contact">{O.btn}</Link>
                  </span>
                </button>
              </div>

              {/* IMAGE PART */}
              <div className="mt-6 flex justify-center">
                <img
                  src={O.img}
                  alt="img"
                  className="w-48 object-contain hover:scale-105 transition-all duration-300"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
        </div>
    )
}
export default OfferCards;
