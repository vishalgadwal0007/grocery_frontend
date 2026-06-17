import React from 'react'

const Contact = () => {
    return (
        <div className='md:pt-25 pt-35 max-w-[1400px] mx-auto px-10 '>
            <div className='bg-red-300 h-fit rounded-3xl'>
                <h1  className=' font-bold text-3xl pt-4 ml-5'>Contact Us </h1>
                <ul className='pl-20 pt-5 m-3 space-y-4 p-4'>
                <li>hrEmail : <span className='hover:text-orange-600 '>hr@gmail.com</span></li>
                <li>hr Contact : <span className='hover:text-orange-600 '>8899665588</span></li>
                    <li>Contact Number : <span className=' hover:text-orange-600'>9876543210</span></li>
                    <li>Email : <span className='hover:text-orange-600 '>anil123@gmail.com</span></li>
                    <li>Location : <span className='hover:text-orange-600 '>Patarkar conoly, mansrower , jaipur,302029</span></li>
                </ul>
            </div>
        </div>
    )
}

export default Contact
