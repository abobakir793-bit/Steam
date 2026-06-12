import React from 'react'
import { games } from "../data/products"
import { Link } from 'react-router-dom'
import Popular from '../components/Popular'
import Component1 from '../components/Component1'

const Products = () => {
  return (
    <div className='px-20 bg-[#1b2838] min-h-screen px-10 py-6 text-white'>
      <Popular className='py-20' />
      <Component1 className='py-20' />
      <div className='grid grid-cols-3 gap-4 grid grid-cols-4 gap-4 mt-[30px]'>
        {games.map((game, index) => (
          <Link to={`/product/${game.id}`} key={index}>
            <div className='w-[300px] border-1 border-black bg-[#16202d] hover:scale-[1.02] duration-200'>
              <img className='w-full h-full object-cover' src={game.mainImage} />
              <h1>{game.mame}</h1>
              <p>{game.price}</p>
            </div>
          </Link>
          
        ))}
        
      </div>
    </div>
  )
}

export default Products