import React from "react";
import { FaMapMarkerAlt } from "react-icons/fa";
import { LuAlarmClock } from "react-icons/lu";
import { FaFacebook, FaTwitter, FaLinkedin } from "react-icons/fa";
import { FaSquareInstagram } from "react-icons/fa6";

function Time() {
  return (
    <div className="hidden md:flex bg-red-600 px-6 py-2 text-white items-center justify-between">
      
      {/* Left Side */}
      <div className="flex items-center gap-3">
        <FaMapMarkerAlt size={18} />
        <span>New market Sandigo - California /</span>

        <LuAlarmClock size={18} />
        <span>9.00 am - 5.00 pm</span>
      </div>

      {/* Right Side */}
      <div className="flex items-center gap-3">
        <span>Follow Us:</span>
        <FaFacebook size={18} className="cursor-pointer hover:text-gray-200" />
        <FaTwitter size={18} className="cursor-pointer hover:text-gray-200" />
        <FaLinkedin size={18} className="cursor-pointer hover:text-gray-200" />
        <FaSquareInstagram size={18} className="cursor-pointer hover:text-gray-200" />
      </div>

    </div>
  );
}

export default Time;
