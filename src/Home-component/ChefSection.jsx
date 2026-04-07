import React from "react";

function ChefSection () {
    const Chefe = [
    {
      name: "Ralph Edwards",
      img: "chefe1.png",
      dec: "Chef Lead",
    },
    {
      name: "Ralph Edwards",
      img: "chefe2.png",
      dec: "Chef Lead",
    },
    {
      name: "Ralph Edwards",
      img: "chefe3.png",
      dec: "Chef Lead",
    },
  ];
    return (
        <div>
<div className="text-center mt-10">
        <h2 className="font-bold text-orange-500">OUR CHEFE</h2>
        <h1 className="text-4xl font-bold mt-2">Meet Our Expert Chefe</h1>
      </div>

      <div className="mx-auto max-w-7xl py-10 px-4 items-center   ">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 max-w-6xl gap-20 mx-auto place-items-center p-2">
          {Chefe.map((C, index) => (
            <div
              key={index}
              className="w-full overflow-hidden rounded-t-[120px]"
            >
              <img
                src={C.img}
                alt="img"
                className="w-full  h-[300px]  object-cover hover:scale-105 duration-300 transition-all"
              />
              <div className=" bg-gray-200 w-full text-center -mt-20 pt-24 pb-6 px-4 rounded-b-4xl transition-all duration-300  ">
                <h1 className="text-3xl font-bold hover:text-red-600 cursor-pointer">
                  {C.name}
                </h1>
                <h2 className="mt-5 text-gray-400 hover:text-black">{C.dec}</h2>
              </div>
            </div>
          ))}
        </div>
      </div>

        </div>
    )
}
export default ChefSection;