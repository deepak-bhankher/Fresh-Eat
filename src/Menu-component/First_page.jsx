import React from "react";
import { Link } from "react-router-dom";
 function First_page () {
    return (

    <div>
  <section
      className="min-h-screen bg-cover bg-center flex  items-center justify-center"
      style={{ backgroundImage: "url('/bg_image_1page.jpg')" }}
    >
      <div>
        {" "}
        <h1 className="text-white text-5xl md:text-6xl font-bold">
         MENU  <br />{" "}
          <span className="text-xl font-bold text-white ml-10 hover:text-red-600">
            <Link to="/">Home</Link> {" "}
          </span>{" "} <span className="text-xl">/</span>
          <span className="text-xl font-bold text-red-600 "> Menu</span>
        </h1>
      </div>
    </section>
        </div>
    )
 }
 export default First_page;



