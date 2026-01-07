import React from "react";
import { Link } from "react-router-dom";
function FirstBlog_page() {
  return (
    <div>
      <section
        className="min-h-screen bg-cover bg-center flex  items-center justify-center"
        style={{ backgroundImage: "url('/bg_image_1page.jpg')" }}
      >
        <div>
          {" "}
          <h1 className="text-white text-5xl md:text-6xl font-bold">
            BLOG <br />{" "}
            <span className="text-xl font-bold text-white ml-3 hover:text-red-600">
              <Link to="/">Home</Link>{" "}
            </span>{" "}
            <span className="text-xl">/</span>
            <span className="text-xl font-bold text-red-600 "> Blog</span>
          </h1>
        </div>
      </section>
    </div>
  );
}
export default FirstBlog_page;
