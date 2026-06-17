import React from 'react'
import CategoryPage from '../CategoryPage/CategoryPage'

const Fruits = () => {
  return (
    <div>
      <CategoryPage title="Fruits & Veggies"
       bgImage={"https://png.pngtree.com/png-clipart/20241016/original/pngtree-fruit-and-vegetable-png-image_16343587.png"} 
       categories={['Fruits', 'Vegetables']}/>
    </div>
  )
}

export default Fruits
