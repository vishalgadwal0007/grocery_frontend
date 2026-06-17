import React from 'react'
import { IoIosArrowForward } from 'react-icons/io'

const Footer = () => {
  return (
    <footer className='bg-zinc-100 py-16 my-5'>
      <div className='max-w-[1400px] mx-auto px-6 lg:px-10 flex flex-wrap gap-12'>

        {/* Logo Section */}
        <div className='w-full md:w-[45%] lg:flex-1'>
          <a href='#' className='text-3xl font-bold'>
            Gr<span className='text-orange-600 uppercase'>o</span>cify
          </a>

          <p className='text-zinc-600 mt-6 max-w-[350px]'>
            Bred for a high content of beneficial substances. Our products are
            all fresh and healthy.
          </p>

          <p className='text-zinc-800 mt-6'>
            2025 &copy; All Rights Reserved
          </p>
        </div>

        {/* Company */}
        <ul className='w-[45%] md:w-auto lg:flex-1'>
          <li>
            <h5 className='text-zinc-800 text-xl font-bold'>Company</h5>
          </li>

          <li className='mt-4'>
            <a href='/about' className='text-zinc-800 hover:text-orange-500'>
              About
            </a>
          </li>

          <li className='mt-4'>
            <a href='/faq' className='text-zinc-800 hover:text-orange-500'>
              FAQ'S
            </a>
          </li>
        </ul>

        {/* Support */}
        <ul className='w-[45%] md:w-auto lg:flex-1'>
          <li>
            <h5 className='text-zinc-800 text-xl font-bold'>Support</h5>
          </li>

          <li className='mt-4'>
            <a href='/support' className='text-zinc-800 hover:text-orange-500'>
              Support Center
            </a>
          </li>

          <li className='mt-4'>
            <a href='/feedback' className='text-zinc-800 hover:text-orange-500'>
              Feedback
            </a>
          </li>

          <li className='mt-4'>
            <a href='/contact' className='text-zinc-800 hover:text-orange-500'>
              Contact Us
            </a>
          </li>
        </ul>

        {/* Newsletter */}
        <div className='w-full md:w-[60%] lg:flex-1'>
          <h5 className='text-zinc-800 text-xl font-bold'>
            Stay Connected
          </h5>

          <p className='mt-6 text-zinc-600'>
            Questions or Feedback?
            <br />
            We'd love to hear from you.
          </p>

          <div className='flex bg-white p-1 rounded-lg mt-6 shadow-sm'>
            <input
              type='email'
              placeholder='Email Address'
              className='h-12 pl-4 flex-1 focus:outline-none'
            />

            <button className='bg-gradient-to-b from-orange-400 to-orange-500 px-4 rounded-lg text-white text-2xl hover:to-orange-600 cursor-pointer'>
              <IoIosArrowForward />
            </button>
          </div>
        </div>

      </div>
    </footer>
  )
}

export default Footer