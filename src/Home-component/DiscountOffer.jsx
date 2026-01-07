import React from "react";
import { Link } from "react-router-dom";
function DiscountOffer () {
    return (
        <div>
<section
        className="w-full py-16"
        style={{ backgroundImage: "url('/offer_bg-image.png')" }}
      >
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* LEFT IMAGE */}
          <div className="flex justify-center">
            <div className="relative">
              <div className=" rounded-full p-10">
                <img
                  src="big-burger.jpg"
                  alt="burger"
                  className="w-[260px] sm:w-[320px] md:w-[380px] lg:w-[420px]"
                />
              </div>
            </div>
          </div>

          {/* RIGHT OFFER BOX */}
          <div className="bg-gray-700 backdrop-blur-md p-8 sm:p-10 rounded-xl text-center lg:text-left">
            <p className="text-orange-500 font-semibold flex justify-center lg:justify-start items-center gap-2">
              🍔 SPECIAL OFFER 🍔
            </p>

            <h1 className="text-white text-2xl sm:text-3xl md:text-4xl font-bold mt-4">
              Get 30% Discount Every Item
            </h1>

            {/* TIMER */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8 text-center">
              {[
                { num: "326", label: "DAYS" },
                { num: "11", label: "HRS" },
                { num: "44", label: "MINS" },
                { num: "26", label: "SECS" },
              ].map((item, i) => (
                <div
                  key={i}
                  className="bg-orange-500 text-white py-5 rounded-md"
                >
                  <h2 className="text-3xl font-bold">{item.num}</h2>
                  <p className="text-sm mt-1">{item.label}</p>
                </div>
              ))}
            </div>

            {/* BUTTON */}
            <button
              className="relative overflow-hidden group mt-10 bg-red-600  
        text-white px-8 py-4 inline-flex items-center gap-2 cursor-pointer"
            >
              <span className="absolute top-0 left-0 h-1/2 bg-orange-500 w-full transition-transform group-hover:translate-x-0 translate-x-full duration-500 "></span>
              <span className="absolute bottom-0 left-0 h-1/2 bg-orange-500 w-full transition-transform group-hover:translate-x-0 -translate-x-full duration-500 "></span>
              <span className="transition-colors relative"><Link to="/Contact">ORDER NOW →</Link></span>
            </button>
          </div>
        </div>
      </section>

        </div>
    )
}
export default DiscountOffer;