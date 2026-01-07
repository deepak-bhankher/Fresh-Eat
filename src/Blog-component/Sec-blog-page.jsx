import React from "react";

function Sec_blogPage () {
    const image = [
        {
            Date:"15  Dec",
            img:"blog1-img.jpg",
            name:"Fast Food Frenzy a Taste ",
            dec:"Read More"
        },
        {
            Date:"15 Dec",
            img:"blog2-img.jpg",
            name:"Benefits of health ",
            dec:"Read More"
        },
        {
            Date:"15 Dec",
            img:"blog3-img.jpg",
            name:"Quick Cravings  ",
            dec:"Read More"
        },
        {
            Date:"15 Dec",
            img:"blog4-img.jpg",
            name:"Fast Food Frenzy a Taste",
            dec:"Read More"
        },
        {
            Date:"15 Dec",
            img:"blog5-img.jpg",
            name:"Benefits of health ",
            dec:"Read More"
        },
        {
            Date:"15 Dec",
            img:"blog1-img.jpg",
            name:"Fast Food Frenzy a Taste ",
            dec:"Read More"
        },
        {
            Date:"15 Dec",
            img:"blog2-img.jpg",
            name:"Quick Cravings  ",
            dec:"Read More"
        },
        {
            Date:"15 Dec",
            img:"blog3-img.jpg",
            name:"Fast Food Frenzy a Taste ",
            dec:"Read More"
        },
    ]
    return (
    <div className="max-w-7xl mx-auto px-4 items-center ml-6 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 max-w-6xl gap-10 place-items-center p-2">
                {image.map((I,index)=> (
                    <div key={index} className="border border-gray-300 shadow-2xl h-80 rounded-2xl  overflow-hidden w-full ">
                        <img src={I.img} alt="img" className="w-full   object-cover hover:scale-105 duration-300 transition-all" />
                        <div className="p-3">
                            <h2 className="text-xl text-white font-extralight px-1 w-20 text-center bg-red-600">{I.Date}</h2>
                            <h1 className="text-xl font-bold mt-2">{I.name}</h1>
                            <h3 className="mt-5">{I.dec}</h3>
                        </div>

                    </div>
                ))}
        </div>
        </div>
    )
}
 export default Sec_blogPage;