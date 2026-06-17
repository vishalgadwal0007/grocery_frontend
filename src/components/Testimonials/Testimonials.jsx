import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import Heading from '../Heading/Heading'
import { IoIosArrowBack, IoIosArrowForward } from 'react-icons/io'
import {FaStar} from "react-icons/fa6";


function Testimonials() {
    return (

        <section>
            <div className='max-w-[1400px] px-10 mx-auto py-20'>
                <Heading highlight="Customers" heading="Saying" />

                <div className='flex justify-end mt-5 py-5 gap-x-3'>
                    <button className=' custom-prev text-xl text-zinc-800 rounded-lg w-11 h-11 flex justify-center items-center bg-zinc-100 hover:bg-gradient-to-b hover:from-orange-400 hover:to-orange-500 hover:text-white cursor-pointer'>
                        <IoIosArrowBack />
                    </button>

                    <button className=' custom-next text-xl text-zinc-800 rounded-lg w-11 h-11 flex justify-center items-center bg-zinc-100 hover:bg-gradient-to-b hover:from-orange-400 hover:to-orange-500 hover:text-white cursor-pointer'>
                        <IoIosArrowForward />
                    </button>
                </div>
                <Swiper navigation={{
                    nextEl: ".custom-next",
                    prevEl: ".custom-prev"
                }}
                    loop={true}
                    breakpoints={{
                        640: { slidesPerView: 1, spaceBetween: 20 },
                        768: { slidesPerView: 2, spaceBetween: 20 },
                        1024: { slidesPerView: 3, spaceBetween: 20 }
                    }}
                    modules={[Navigation]}
                    className="mySwiper">

                    {
                        review.map(item => {
                            return (
                                <SwiperSlide className='bg-zinc-100 rounded-xl p-8'>
                                    <div className='flex gap-5 items-center'>
                                        <div className='w-16 h-16 rounded-full bg-red-500 outline-2 outline-orange-500 outline-offset-4 overflow-hidden'>
                                            <img src={item.image} className='w-full h-full '/>
                                        </div>
                                        <div>
                                            <h5 className='text-xl font-bold'>{item.name}</h5>
                                            <p className='texxt-zinc-600'>{item.profession}</p>
                                            <span className='flex text-yellow-400 mt-3 text-xl gap-1'>
                                                {Array.from({length:item.rating}, (_, index)=>(
                                                    <FaStar />
                                                )) }
                                            </span>
                                        </div>
                                    </div>
                                    <div className='mt-10 min-h-[15vh]'>
                                        <p className='text-zinc-600'>{item.para}</p>
                                    </div>

                                </SwiperSlide>

                            )
                        })
                    }
                </Swiper>



            </div>
        </section>
    )
}

export default Testimonials

const review = [
    {
        id: 1,
        name: 'Emily Johnson',
        profession: 'Food Blogger',
        rating: 3,
        para: 'Fresh fruits and vegetables always arrive on time. Quality is excellent, prices are fair, and service is reliable.',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSvxtiWD55NY9VbZHoa6JLcSaUSLERZIZgcHw&s'
    },
    {
        id: 2,
        name: 'David Smith',
        profession: 'Chef',
        rating: 5,
        para: 'I love the freshness of ingredients. The products help me prepare delicious meals with consistent quality daily.',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSvxtiWD55NY9VbZHoa6JLcSaUSLERZIZgcHw&s'
    },
    {
        id: 3,
        name: 'Alya Zahra',
        profession: 'Model',
        rating: 3,
        para: 'Healthy food options and quick delivery make shopping easy. Everything arrives fresh, clean, and well packaged.',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSvxtiWD55NY9VbZHoa6JLcSaUSLERZIZgcHw&s'
    },
    {
        id: 4,
        name: 'Carlos Mendes',
        profession: 'Fitness Coach',
        rating: 4,
        para: 'Great selection of healthy products. Fresh produce and fast delivery support my fitness lifestyle and nutrition.',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSvxtiWD55NY9VbZHoa6JLcSaUSLERZIZgcHw&s'
    },
    {
        id: 5,
        name: 'Natcha Phongchai',
        profession: 'Nutritionist',
        rating: 5,
        para: 'The quality of fruits and vegetables is impressive. Fresh products, affordable prices, and dependable delivery every time.',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSvxtiWD55NY9VbZHoa6JLcSaUSLERZIZgcHw&s'
    }
]