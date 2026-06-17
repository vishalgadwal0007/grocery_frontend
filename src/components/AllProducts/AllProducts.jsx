import React from 'react'
import CategoryPage from '../CategoryPage/CategoryPage'

const AllProducts = () => {
  return (
    <div>
      <CategoryPage title="All Products"
       bgImage={"https://png.pngtree.com/png-vector/20231116/ourmid/pngtree-assortment-of-grocery-items-arranged-on-png-image_10536689.png"}
       categories={['All']} />
      
    </div>
  )
}

export default AllProducts
