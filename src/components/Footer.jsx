import React from "react";
import { Link } from "react-router-dom";
function Footer() {
  return (
    <footer className="bg-gray-800">
      <div className="max-w-7xl mx-auto px-4">
        <div className="bg-orange-400 rounded-3xl p-6 md:p-10 grid grid-cols-1 md:grid-cols-3 text-center md:text-left">
          {/* Address */}
          <div className="flex flex-col md:flex-row items-center gap-4">
            <div className="bg-white text-orange-500 p-4 rounded-4xl">📍</div>
            <div>
              <p className="font-semibold text-white">Address</p>
              <p className="text-xl text-white">
                4648 Rocky Road
                <br /> Philadelphia
              </p>
            </div>
          </div>

          {/* email */}
          <div className="flex flex-col md:flex-row items-center gap-4 ">
            <div className="bg-white text-orange-500 p-4 rounded-4xl">✉️</div>
            <div className="text-white">
              <p className="font-semibold">send email</p>
              <p className="text-xl">info@exmple.com</p>
            </div>
          </div>

          {/* Phone number */}
          <div className="flex flex-col md:flex-row items-center gap-4 ">
            <div className="bg-white text-orange-500 p-4 rounded-4xl">📞</div>
            <div className="text-white">
              <p className="font-semibold">call emergency</p>
              <p className="text-xl ">+88 0123 654 99</p>
            </div>
          </div>
        </div>
      </div>

      {/* bottom footer */}
      <div className="max-w-7xl mx-auto px-4 mt-16 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 text-center sm:text-left">
          {/* logo */}
          <div>
            <img src="logoWhite.svg" alt="logo" />
            <p className="text-white mt-5">
              Phasellus ultricies aliquam volutpat ullamcorper laoreet neque, a
              lacinia curabitur lacinia mollis
            </p>
          </div>

          {/* Quick Links */}
          <div className="text-white">
            <h1 className="text-3xl font-bold">Quick Links</h1>
            <p className="bg-orange-500 h-1 w-20 mt-3 rounded-2xl"></p>
            <div className="mt-4 font-bold space-y-4">
              <h2 className=" hover:text-red-600 transition-all duration-500 w-24">
                <Link to="/Page">About Us</Link>
              </h2>
              <h2 className=" hover:text-red-600 transition-all duration-500 w-24">
                <Link to="/Menu">Our Gallery</Link>
              </h2>
              <h2 className=" hover:text-red-600 transition-all duration-500 w-24">
                <Link to="/Blog">Our Blog</Link>
              </h2>
              <h2 className=" hover:text-red-600 transition-all duration-500 w-24">
                <Link>FAQ`S</Link>
              </h2>
              <h2 className=" hover:text-red-600 transition-all duration-500 w-24">
                <Link to="/Contact">Contact Us</Link>
              </h2>
            </div>
          </div>

          {/* Our Menu */}
          <div className="text-white">
            <h1 className="text-3xl font-bold">Our Menu</h1>
            <p className="bg-orange-500 h-1 w-16 mt-3 rounded-2xl"></p>
            <div className="space-y-4 mt-4 font-bold w-24">
              <h2 className="hover:text-red-600 transition-all duration-500 cursor-pointer">
                <Link>Burger King </Link>
              </h2>
              <h2 className="hover:text-red-600 transition-all duration-500 cursor-pointer">
                <Link>Pizza king </Link>
              </h2>
              <h2 className="hover:text-red-600 transition-all duration-500 cursor-pointer">
                <Link>Fresh Food </Link>
              </h2>
              <h2 className="hover:text-red-600 transition-all duration-500 cursor-pointer">
                <Link>Vegetable </Link>
              </h2>
              <h2 className="hover:text-red-600 transition-all duration-500 cursor-pointer">
                <Link>Desserts </Link>
              </h2>
            </div>
          </div>

          {/* Contact Us */}

          <div className="text-white">
            <h1 className="text-3xl font-bold">Contact Us</h1>
            <p className="h-1 bg-orange-500 w-16 mt-3 rounded-2xl"></p>
            
            <p className="font-medium mt-4">Monday – Friday: 8am – 4pm <br/>
Saturday: 8am – 12am</p>

<input type="text" placeholder="Your Email Address" className="bg-white p-3 h-10 text-black rounded-xl mt-5" />
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
