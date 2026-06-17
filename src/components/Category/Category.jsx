import React from 'react'
import Heading from '../Heading/Heading'
import Button from '../Button/Button'
import { Link } from 'react-router-dom'

function Category() {

  const renderCards = category.map((card) => {
    return (
      // card image

      <div key={card.id} className='flex-1 basis-[300px]'>
        <div className=' w-full min-h-[30vh] relative -mb-10'>
          <img src={card.image} alt={card.title} className='mx-auto  mt-10absolute bottom-0 w-full h-full object-cover' />
        </div>


        {/* card content */}

        <div className='bg-zinc-100 pt-17 p-8 rounded-xl'>
          <h3 className='text-zinc-800 text-3xl font-bold'>{card.title}</h3>
          <p className='text-zinc-600 mt-3 mb-9'>{card.description}</p>
          <Link to={card.path} className='bg-gradient-to-b from-orange-400 to-orange-500 text-white px-8 py-3 rounded-lg md:text-lg text-md hover:scale-105 hover:to-orange-600 transition-all duration-300 cursor-pointer'>
            See All
          </Link>
        </div>
      </div>
    )
  })

  return (
    <section>
      <div className='max-w-[1400px] mx-auto px-10 py-20'>
        <Heading highlight="shop" heading="by category" />

        {/* Category card */}
        <div className='flex flex-wrap gap-10 md:mt-15 '>
          {renderCards}
        </div>
      </div>
    </section>
  )
}

export default Category

const category = [
  {
    id: 1,
    title: 'fruits & veggies',
    description: 'Fresh, organic produce sourced daily from local farms. Explore a wide range of seasonal fruits and crisp vegetables.',
    image: 'https://png.pngtree.com/png-clipart/20240418/original/pngtree-fruit-and-vegetables-png-image_14896458.png',
    path:'/fruits'
  },
  {
    id: 2,
    title: 'Dairy & Eggs',
    description:'Wholesome dairy products and free-range eggs. From creamy milk and yogurt to artisanal cheeses.',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFvgBFzgT7MMm1J6Rzeep3aXnk4WngwOX5cA&s',
    path:'/dairy'
  },
  {
    id: 3,
    title: 'Meat & SeaFood',
    description:'High quality, responsible sourced meat and seafood. choose from fresh cuts, marinated options, and more .',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR-iw59mvLUbowmoBXkhTTvGn9Ea6_FCP37tA&s',
    path:'/seafood'
  }
]