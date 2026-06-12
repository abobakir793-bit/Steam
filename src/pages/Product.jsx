import React, { useState } from 'react'
import { games } from '../data/products'
import { Link, useParams } from 'react-router-dom'

const Product = () => {
  const { productID } = useParams()

  const product = games.find(p => p.id === Number(productID))

  if (!product) {
    return <h1>Product not found!</h1>
  }

  const [mainImage, setMainImage] = useState(product.mainImage)

  return (
    <div className='bg-[#1b2838] min-h-screen pt-10'>

      <div className='w-[1380px] mx-auto'>

        <h1 className='text-white text-[42px] mb-4 font-light'>
          {product.name}
        </h1>

        <div className='flex gap-4'>

          <div>

            <img
              src={mainImage}
              alt=""
              className='w-[940px] h-[530px] object-cover transition-all duration-300'
            />

            <div className='flex gap-2 mt-3'>

              {product.images.map((image, index) => (
                <img
                  key={index}
                  src={image}
                  alt=""
                  onClick={() => setMainImage(image)}
                  className='w-[180px] h-[100px] object-cover border-2 border-white cursor-pointer transition-all duration-300 hover:border-blue-500'
                />
              ))}

            </div>

          </div>

          <div className='w-[380px] bg-[#16202d] p-4'>

            <img
              src={product.mainImage}
              alt=""
              className='w-full h-[180px] object-cover'
            />

            <p className='text-[#c7d5e0] text-[15px] leading-6 mt-4'>
              {product.description}
            </p>

            <div className='mt-8 space-y-4'>

              <div className='flex gap-3'>
                <span className='text-[#556772] uppercase text-[13px]'>
                  Недавние обзоры:
                </span>

                <span className='text-[#66c0f4]'>
                  {product.nedavniyObzors}
                </span>
              </div>

              <div className='flex gap-3'>
                <span className='text-[#556772] uppercase text-[13px]'>
                  Обзоры(русский):
                </span>

                <span className='text-[#66c0f4]'>
                  {product.obzors}
                </span>
              </div>

              <div className='flex gap-3'>
                <span className='text-[#556772] uppercase text-[13px]'>
                  Дата выхода:
                </span>

                <span className='text-[#c7d5e0]'>
                  {product.vihod}
                </span>
              </div>

              <div className='flex gap-3'>
                <span className='text-[#556772] uppercase text-[13px]'>
                  Разработчик:
                </span>

                <span className='text-[#66c0f4]'>
                  {product.razrab}
                </span>
              </div>

              <div className='flex gap-3'>
                <span className='text-[#556772] uppercase text-[13px]'>
                  Издатель:
                </span>

                <span className='text-[#66c0f4]'>
                  {product.izdatel}
                </span>
              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  )
}

export default Product