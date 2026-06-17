import React from 'react'
import Button from '../Button/Button'

const Hero = () => {
    return (
        <section>
            <div className=' max-w-[1400px] min-h-screen mx-auto px-10 flex md:flex-row flex-col items-center md:pt-25 pt-35'>

                {/* Hero Content */}
                <div className='flex-1'>
                    <span className='bg-orange-100 text-orange-500 text-lg px-5 py-2 rounded-full'>Export Best Quality...</span>
                    <h1 className='md:text-7xl/20 text-5xl/14 font-bold mt-4'>
                        Tasty Organic <span className='text-orange-500'>Fruits</span> & <span className='text-orange-500'>Veggies</span> <br/>In Your City
                    </h1 >
                    <p className='text-zinc-600 md:text-lg text-md max-w-[530px] mt-5 mb-10'>
                        Bred for a high content of benificial substance. Our products are fresh and helthy.
                    </p>
                    <Button content="Shop Now"/>
                </div>

                {/* Hero Image */}
                <div className='flex-1'>
                    <img src='https://t4.ftcdn.net/jpg/00/34/07/75/360_F_34077543_yAdu3ViA7Ke7s20V98gwdDxbY3XaF1C3.jpg' alt='Hero Image' className='w-[800px]' />

                </div>
            </div>

        </section>
    )
}

export default Hero
