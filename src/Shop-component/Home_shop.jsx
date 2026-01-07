import React from "react";
import { Link } from "react-router-dom";
function First_page () {
    return (
       <section className="min-h-screen bg-cover bg-center flex items-center justify-center" style={{backgroundImage:"url('bg_image_1page.jpg')"}}>
 
 <div>
    <h1 className="text-white font-bold text-5xl md:text-6xl"> SHOP <br/>
        <span className="text-xl font-bold text-white ml-3 hover:text-red-600"><Link to="/">Home</Link></span>
        <span className="text-xl ml-2">/</span>
        <span className="text-xl font-bold text-red-600 ml-2 ">Shop</span>
    </h1>
    
 </div>

        
       </section>
    )
}
export default First_page;