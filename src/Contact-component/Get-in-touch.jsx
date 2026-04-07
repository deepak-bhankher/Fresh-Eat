import React, { useState } from "react";

function Get_inTouch() {
  return (
    <div className="max-w-7xl px-4 sm:px-6 lg:px-10 py-16">
      <h2 className="text-4xl font-bold mb-10">Get in Touch</h2>

      <form className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <input
            type="text"
            name="Name"
            placeholder="Full Name"
            className="w-full rounded-xl border border-red-600 bg-red-50 px-6 py-4 outline-none"
          />

          <input
            type="email"
            name="Email"
            placeholder="Email Address"
            className="w-full rounded-xl border px-6 py-4 border-red-600 bg-red-50 outline-none"
          />

          <input
            type="text"
            name="Phone"
            placeholder="Phone Number"
            className="w-full rounded-xl border px-6 py-4 border-red-600 bg-red-50 outline-none"
          />
        </div>

        <textarea
          rows="6"
          name="Message"
          placeholder="Write your message here..."
          className="w-full rounded-xl border border-red-600 bg-red-50 px-4 py-6 outline-none"
        ></textarea>
        <button className=" mb-10 w-full relative overflow-hidden group border border-red-600 px-6 py-3 mx-auto bg-red-600 text-white cursor-pointer">
          <span className="absolute top-0 left-0 w-full h-1/2 bg-orange-400 translate-x-full transform group-hover:translate-x-0 transition-transform duration-500 "></span>
          <span className="absolute bottom-0 left-0 w-full h-1/2 bg-orange-400 -translate-x-full transform group-hover:translate-x-0 transition-transform duration-500 "></span>
          <span className="relative transition-colors">ORDER NOW →</span>{" "}
        </button>
      </form>
    </div>
  );
}

export default Get_inTouch;
