import React from 'react'

const About = () => {
    return (

        <div className='max-w-[1400px] mx-auto px-10'>

            {/* about us */}


            <div className=' pt-4 pl-5 bg-orange-300 rounded-3xl h-fit mt-30 mb-7'>
                <h1 className='font-bold text-2xl '><span  className=' hover:text-orange-400 '>About Us</span> </h1>
                <p className='px-10 py-10 text-xl '>
                    We provide fresh and healthy food to our customers with the best quality and service.
                </p>
            </div>


            {/* Our Story */}


            <div className=' pt-4 pl-5 bg-red-200 rounded-3xl h-fit m-3  '>
                <h1 className='font-bold text-2xl'><span className=' hover:text-orange-400 '>Our Story</span> </h1>
                <p className='px-10 py-10 text-xl'>
                    We started our journey in 2020 with the goal of delivering fresh and healthy food to everyone. Today, we serve thousands of happy customers.
                </p>
            </div>


            {/* Why Choose Us */}


            <div className='  pt-4 pl-5 bg-green-200 rounded-3xl h-fit m-3'>
                <h1 className='font-bold text-2xl'> <span className=' hover:text-orange-400 '>Why Choose Us</span></h1>
                <p className='px-10 py-10  gap- y-10 text-xl'>
                    <ul className="space-y-3 px-10 py-10">
                        <li>✅ Fresh Products</li>
                        <li>✅ Fast Delivery</li>
                        <li>✅ Best Quality</li>
                        <li>✅ Affordable Prices</li>
                    </ul>
                </p>
            </div>


            {/* Team Section */}


            <div className=' pt-4 pl-5 bg-blue-200 rounded-3xl h-fit m-3'>
                <h1 className='font-bold text-2xl'> <span  className=' hover:text-orange-400 '>Team Section</span></h1>
                <p className='px-10 py-10 text-xl'>
                    <ul className='px-10 py-10 space-y-3'>
                        <li>👨‍💼 John Doe - Founder</li>
                        <li>👩‍💼 Jane Smith - Manager</li>
                        <li>👨‍🍳 Alex Brown - Chef</li>
                    </ul>
                </p>
            </div>


            {/* Statistics Section */}

            <div className='  pt-4 pl-5 bg-pink-200 rounded-3xl h-fit m-3'>
                <h1 className='font-bold text-2xl'> <span className=' hover:text-orange-400 '>Statistics Section</span></h1>
                <p className='px-10 py-10  text- text-xl'>
                    <ul className='px-10 py-10 space-y-3'>
                        <li>🎉 10,000+ Happy Customers</li>
                        <li>🛒 500+ Products</li>
                        <li>👥 50+ Team Members</li>
                        <li>⭐ 5 Years Experience</li>
                    </ul>
                </p>
            </div>

        </div>



    )
}

export default About
