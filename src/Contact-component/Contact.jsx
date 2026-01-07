import React from 'react'

const Sec_Contact = () => {
  const Details = [
    {
      name:"Phone Number",
      img:"Phon.png",
      No:"+123 (5246) 2356 65"
    },
    {
      name:"Email Address",
      img:"gmail.png",
      No:"Deep@gmail.com"
    },
    {
      name:"Our Address",
      img:"Location.png",
      No:"8502 Preston Rd."
    },
    {
      name:"Opening Time",
      img:"clock.png",
      No:"Mon-Fri 09:00 AM 05:00 PM"
    },
  ]
  return (
    <div className='max-w-7xl mx-auto p-20 mt-20'>
        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10 mx-auto'>
{Details.map((i,items) => (
  <div key={items}  className='border border-gray-300 text-center h-60 shadow-2xl hover:scale-105 transition-all duration-400 ' >
    <div className='flex justify-center'>
        <img src={i.img} alt="img" className='h-20 w-20 mt-5' />

    </div>
    
    <div className='mt-5'>
      <h1 className='text-2xl font-bold' >{i.name}</h1>
      <h2 className='mt-2 text-gray-600'>{i.No}</h2>
    </div>

  </div>
))}

        </div>


    </div>
  )
}

export default Sec_Contact;
