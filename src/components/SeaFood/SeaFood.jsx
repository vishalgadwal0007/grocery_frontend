import React from 'react'
import Banner from '../Banner/Banner'
import CategoryPage from '../CategoryPage/CategoryPage'

const SeaFood = () => {
  return (
    <div>
        <CategoryPage title="Meat & SeaFoods "
         bgImage={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTkaUs7JIlzT37iyQ4QapZ7pYZUPZZ6P-JxKQ&s"} 
         categories={['Meat', 'Seafood']}/>
    </div>
  )
}

export default SeaFood
