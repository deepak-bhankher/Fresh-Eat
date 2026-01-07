import React, { useState } from "react";

function Get_inTouch() {
  const [formData, setformData] = useState({
    Name: "",
    Email: "",
    Phone: "",
    Subject: "",
    Message: "",
  });
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setformData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.Name ||
      !formData.Email ||
      !formData.Phone ||
      !formData.Subject ||
      !formData.Message
    ) {
      alert("Please fill all Details");
      return;
    }
    setSuccess(true);
  };
  return (
    <div className="max-w-7xl px-4 sm:px-6 lg:px-10 py-16">
      <h2 className="text-4xl font-bold mb-10">Get in Touch</h2>
      <form className="space-y-6" onSubmit={handleSubmit}>
        {/* coloms */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <input
            type="text"
            name="Name"
            placeholder="Full Name"
            value={formData.Name}
            onChange={handleChange}
            className="w-full rounded-xl border border-red-600 bg-red-50 px-6 py-4 outline-none focus:ring-2 focus:ring-red-600"
          />
          <input
            type="text"
            name="Email"
            placeholder="Email Address"
            value={formData.Email}
            onChange={handleChange}
            className="w-full rounded-xl border py-4 px-6 border-red-600 bg-red-50 outline-none focus:ring-2 focus:ring-red-600"
          />
          <input
            type="text"
            name="Phone"
            placeholder="Phone Number"
            value={formData.Phone}
            onChange={handleChange}
            className="w-full rounded-xl border py-4 px-6 border-red-600 bg-red-50 outline-none focus:ring-2 focus:ring-red-600"
          />

          <select
            className="w-full rounded-xl border border-red-600 bg-red-50 px-4 py-6 focus:ring-2 outline-none focus:ring-red-600"
            value={formData.Subject}
            onChange={handleChange}
            name="Subject"
          >
            <option>Subject</option>
            <option value="Support">Support</option>
            <option value="Business">Business</option>
          </select>
        </div>

        <textarea
          rows="6"
          placeholder="Write your message here..."
          value={formData.Message}
          onChange={handleChange}
          name="Message"
          className="w-full rounded-xl border border-red-600 bg-red-50 px-4 py-6 focus:ring-2  outline-none focus:ring-red-600"
        ></textarea>

        {/* chekbox */}

        <p className="text-gray-600">
          Collaboratively formulate principle capital. Progressively evolve user
        </p>

        <button
          type="submit"
          className="w-full relative overflow-hidden group bg-red-600 px-6 py-4 text-white font-bold cursor-pointer "
        >
          <span className="absolute w-full h-1/2 top-0 left-0 bg-orange-500 transform transition-transform group-hover:translate-x-0 translate-x-full duration-500 "></span>
          <span className="absolute w-full h-1/2 bottom-0 left-0 transform bg-orange-500 transition-transform group-hover:translate-x-0 -translate-x-full duration-500 "></span>
          <span className="relative transition-colors duration-500">
            {" "}
            SUBMIT NOW
          </span>
        </button>
        {success && (
          <p className="text-green-500 font-semibold text-center">
            {" "}
            ✔ Form submitted successfully!
          </p>
        )}
      </form>
    </div>
  );
}
export default Get_inTouch;
