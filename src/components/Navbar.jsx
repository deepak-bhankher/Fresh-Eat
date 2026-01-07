import React, { useState } from "react";
import { FaSearch } from "react-icons/fa";
import { Link } from "react-router-dom";

function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <nav className="bg-black">
      <div className=" flex items-center justify-between max-w-7xl mx-auto  px-5 py-3 ">
        {/* logo */}
        <img src="logoWhite.svg" alt="logo" className="w-36 cursor-pointer " />

        {/* Desctop menu  */}

        <ul className="hidden md:flex text-white font-medium  text-sm gap-8">
          <li className="hover:text-red-600 transition-all">
            <Link to="/">Home</Link>
          </li>
          <li className="hover:text-red-600 transition-all">
            <Link to="/Page">Page </Link>
          </li>
          <li className="hover:text-red-600 transition-all">
            <Link to="/Menu">Menu</Link>
          </li>
          <li className="hover:text-red-600 transition-all">
            <Link to="/Blog">Blog</Link>
          </li>
          <li className="hover:text-red-600 transition-all">
            <Link to="/Shop">Shop</Link>
          </li>
          <li className="hover:text-red-600 transition-all">
            <Link to="/Contact">Contact</Link>
          </li>
        </ul>

        {/* right side  button */}

        <div className="hidden lg:flex items-center gap-5">
          <FaSearch className="text-white cursor-pointer" />
          <button
            className="
    relative overflow-hidden
    px-6 py-3 bg-red-600
    text-white font-semibold
    border border-red-500
    group cursor-pointer
  "
          >
            {/* TOP HALF */}
            <span
              className="
      absolute top-0 left-0
      w-full h-1/2
      bg-orange-500
      transform translate-x-full
      group-hover:translate-x-0
      transition-transform duration-500 
    "
            ></span>

            {/* BOTTOM HALF */}
            <span
              className="
      absolute bottom-0 left-0
      w-full h-1/2
      bg-orange-500
      transform -translate-x-full
      group-hover:translate-x-0
      transition-transform duration-500
    "
            ></span>

            {/* TEXT */}
            <span className="relative  transition-colors duration-300 ">
              <Link to = "/Contact">ORDER NOW →</Link>
            </span>
          </button>
        </div>

        {/* mobile menu button */}
        <div className="md:hidden text-white text-2xl">
          <button onClick={() => setOpen(!open)}> ☰</button>
        </div>

        {/* mobile icons */}
        {open && (
          <div className="md:hidden absolute top-20 right-0   bg-black  text-white px-6 pb-4">
            <ul className="flex flex-col  gap-4">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/Page">Page</Link>
              </li>
              <li>
                <Link to="/Menu">Food Menu</Link>
              </li>
              <li>
                <Link to="/Blog">Blog</Link>
              </li>
              <li>
                <Link to="/Shop">Shop</Link>
              </li>
              <li>
                <Link to="/Contact">Contact</Link>
              </li>
              <button className="bg-red-600 -mt-2 px-2  py-2  text-white">
                ORDER NOW →
              </button>
            </ul>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
