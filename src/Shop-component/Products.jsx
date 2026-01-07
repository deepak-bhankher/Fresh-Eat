import React from "react";
import { Link } from "react-router-dom";
function Products() {
  const Products = [
    {
      name: "Chicken Pizza",
      img: "chiken_Pizza.png",
      title: "The registration fee",
      Rs: "$24.00",
      btn: "ORDER NOW",
    },
    {
      name: "Egg and Cucumber",
      img: "egg_chacumbar.png",
      title: "The registration fee",
      Rs: "$24.00",
      btn: "ORDER NOW",
    },
    {
      name: "Chicken Fried Rice",
      img: "Rice.png",
      title: "The registration fee",
      Rs: "$24.00",
      btn: "ORDER NOW",
    },
    {
      name: "Chicken Leg Piece",
      img: "leg_piece.png",
      title: "The registration fee",
      Rs: "$24.00",
      btn: "ORDER NOW",
    },

    {
      name: "Egg and Cucumber",
      img: "egg_chacumbar.png",
      title: "The registration fee",
      Rs: "$24.00",
      btn: "ORDER NOW",
    },
    {
      name: "Chicken Fried Rice",
      img: "Rice.png",
      title: "The registration fee",
      Rs: "$24.00",
      btn: "ORDER NOW",
    },
    {
      name: "Chicken Pizza",
      img: "chiken_Pizza.png",
      title: "The registration fee",
      Rs: "$24.00",
      btn: "ORDER NOW",
    },

    {
      name: "Egg and Cucumber",
      img: "egg_chacumbar.png",
      title: "The registration fee",
      Rs: "$24.00",
      btn: "ORDER NOW",
    },
    {
      name: "Chicken Leg Piece",
      img: "leg_piece.png",
      title: "The registration fee",
      Rs: "$24.00",
      btn: "ORDER NOW",
    },
    {
      name: "Chicken Pizza",
      img: "chiken_Pizza.png",
      title: "The registration fee",
      Rs: "$24.00",
      btn: "ORDER NOW",
    },
  ];
  return (
    <div className="max-w-7xl mx-auto p-20 ">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 max-w-6xl gap-10 mx-auto">
        {Products.map((A, item) => (
          <div key={item} className="pt-16 pb-4 text-center relative">
            <div className="flex justify-center">
              <img
                src={A.img}
                alt="img"
                className="h-32 w-32  hover:scale-105 transition-all duration-500  "
              />
            </div>

            <div className="border border-gray-300 rounded-3xl shadow-2xl  h-60 -mt-5 ">
              <h1 className="text-2xl font-bold mt-5">{A.name}</h1>
              <h2 className="mt-3 text-gray-600">{A.title}</h2>
              <h3 className="text-xl mt-3 font-bold text-red-600">{A.Rs}</h3>
              <button className="mt-3 border font-extralight border-gray-200 bg-red-100 px-3 py-1 rounded-2xl hover:bg-red-600 hover:text-white hover:scale-105 transition-all  duration-500 cursor-pointer">
                <Link to="/Contact"> {A.btn}</Link>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
export default Products;
