import React from "react";

function SideBar_Shop() {
   
  return (
    <div className="max-w-7xl mx-auto py-10 px-4 flex">
      {/*  main grid */}

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* sidebar */}
        <div className="lg:col-span-1 flex flex-col gap-8">
          <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-2xl   top-20 h-fit">
            <h2 className="text-xl font-semibold mb-4 border-b-2 border-red-600 inline-block">
              Search{" "}
            </h2>
            <div>
              <input
                type="text"
                placeholder="Search"
                className="bg-gray-100 border border-gray-200  focus:outline-none focus:border-red-600 flex-1"
              />
            </div>

            <div>
              {/* sec title search */}
              <h2 className="text-xl font-semibold mb-4 border-b-2 border-red-600 inline-block">
                Search
              </h2>
              <div className="flex flex-wrap gap-3">
                {[
                  "Cheese",
                  "Cocktail",
                  "Drink",
                  "Uncategorized",
                  "Pizza",
                  "Non Veg",
                ].map((items, N) => (
                  <button
                    key={N}
                    className="bg-gray-200 hover:text-white cursor-pointer px-4 py-2 rounded-2xl text-sm hover:bg-red-600 transition"
                  >
                    {items}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 2nd side bar */}

          <div className="bg-white rounded-2xl p-6 shadow-2xl border-gray-200">
            <h2 className="text-xl font-semibold mb-6 border-b-2 border-red-500 inline-block">
              Filter By Price
            </h2>

            {/* ITEM */}
            {[
              {
                name: "Ruti With Beef Slice",
                img: "sidebar1-pic.png",
                old: "35$",
                price: "25$",
              },
              {
                name: "Fast Food Combo",
                img: "sidebar2-pic.png",
                old: "95$",
                price: "75$",
              },
              {
                name: "Divicious Salad",
                img: "sidebar3-pic.png",
                old: "65$",
                price: "55$",
              },
              {
                name: "Divicious Salad",
                img: "sidebar4-pic.png",
                old: "65$",
                price: "55$",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="flex items-center gap-4 border rounded-xl p-3 mb-4 hover:text-red-600"
              >
                <img
                  src={item.img}
                  alt={item.name}
                  className="w-14 h-14 rounded-full object-cover"
                />

                <div className="flex-1">
                  <h4 className="font-semibold text-sm">{item.name}</h4>

                  {/* Stars */}
                  <div className="text-orange-400 text-sm">★★★★☆</div>

                  {/* Price */}
                  <div className="text-sm mt-1">
                    <span className="text-red-600  font-semibold mr-2">
                      {item.price}
                    </span>
                    <span className="line-through text-gray-400">
                      {item.old}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* products */}


    </div>
  );
}
export default  SideBar_Shop;
