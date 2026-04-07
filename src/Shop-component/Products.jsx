import React from "react";

function Products() {
  const items = [
    {
      name: "Egg and Cucumber",
      title: "Fresh & Healthy",
      Rs: "$28",
      image: "egg_chacumbar.png",
    },
    {
      name: "Chicken Leg Piece",
      title: "Crispy & Juicy",
      Rs: "$20.99",
      image: "leg_piece.png",
    },
    {
      name: "Chicken Fried Rice",
      title: "Spicy Special",
      Rs: "$100",
      image: "Rice.png",
    },
    {
      name: "Chicken Pizza",
      title: "Cheesy Blast",
      Rs: "$26",
      image: "chiken_Pizza.png",
    },
    {
      name: "Burger",
      title: "Double Patty",
      Rs: "$60",
      image: "burger.jpg",
    },
    {
      name: "Momos",
      title: "Steam Hot",
      Rs: "$50",
      image: "momos.png",
    },
    {
      name: "Chicken Leg Piece",
      title: "Crispy & Juicy",
      Rs: "$20.99",
      image: "leg_piece.png",
    },
    {
      name: "Pasta",
      title: "Italian Style",
      Rs: "$90",
      image: "pasta.jpg",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto p-20">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10">
        {items.map((item, index) => (
          <div
            key={index}
            className="border border-gray-300 rounded-3xl shadow-2xl w-full text-center p-5"
          >
            <div className="flex justify-center">
              <img
                src={item.image}
                alt="image"
                className="h-40 w-40 hover:scale-105 duration-400 "
              />
            </div>

            <div>
              <h1 className="text-xl font-bold mt-5">{item.name}</h1>
              <h2 className="mt-3 text-gray-600">{item.title}</h2>
              <h3 className="text-xl mt-3 font-bold text-red-600">
                {item.price}
              </h3>

              {/* ORDER BUTTON */}
              <button className="mt-5 bg-red-100 text-red-600 hover:scale-105 duration-400 cursor-pointer font-bold hover:text-white px-6 py-2 rounded-2xl hover:bg-red-600 transition-all">
                Order
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;
