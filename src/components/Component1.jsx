import React from 'react'
import { sales } from '../data/productss'

const Component1 = () => {
  return (
    <div className='px-20 mt-10'>

  <div className='flex justify-between items-center mb-5'>
    <h1 className='text-white text-3xl font-bold'>
      Скидки и мероприятия
    </h1>

    <button className='border border-gray-500 text-white px-4 py-2'>
      БОЛЬШЕ ПРОДУКТОВ
    </button>
  </div>

  <div className='flex gap-4'>

    <div className='w-[306px] h-[390px] bg-[#1a4c6d]'>

      <img
        src={sales[0].image}
        alt=""
        className='w-[306px] h-[260px] object-cover'
      />

      <div className='p-3'>

        <h2 className='text-white text-[14px]'>
          {sales[0].title}
        </h2>

        <p className='text-[#8f98a0] mt-2'>
          Заканчивается 1 июн в 22:00
        </p>

        <div className='mt-3 inline-block bg-[#8bc53f] text-[26px] px-3'>
          {sales[0].discount}
        </div>

      </div>

    </div>

    <div className='w-[306px] h-[390px] bg-[#1a4c6d]'>

      <img
        src={sales[1].image}
        alt=""
        className='w-[306px] h-[260px] object-cover'
      />

      <div className='p-3'>

        <h2 className='text-white text-[14px]'>
          {sales[1].title}
        </h2>

        <p className='text-[#8f98a0] mt-2'>
          Заканчивается 3 июн в 22:00
        </p>

        <div className='flex items-center mt-1'>

          <div className='bg-[#8bc53f] text-[26px] px-3'>
            {sales[1].discount}
          </div>

          <div className='bg-[#263645] px-5 py-1'>

            <p className='text-gray-400 line-through text-[11px]'>
              {sales[1].oldPrice}
            </p>

            <p className='text-green-400 text-[12px]'>
              {sales[1].price}
            </p>

          </div>

        </div>

      </div>

    </div>

    <div className='flex flex-col gap-4 w-[306px] h-[186px]'>

      <div className='bg-[#1a4c6d]'>

        <img
          src={sales[2].image}
          alt=""
          className='w-[306px] h-[143px] object-cover'
        />

        <div className='p-4'>

          <h2 className='text-white text-[14px]'>
            {sales[2].title}
          </h2>

          <div className='flex justify-end mt-4'>

            <div className='flex'>

              <div className='bg-[#8bc53f] text-[28px] px-2ё'>
                {sales[2].discount}
              </div>

              <div className='bg-[#263645] px-3 py-1'>
                <p className='text-green-400'>
                  {sales[2].price}
                </p>
              </div>

            </div>

          </div>

        </div>

      </div>

      <div className='bg-[#1a4c6d]'>

        <img
          src={sales[3].image}
          alt=""
          className='w-full h-[230px] object-cover'
        />

        <div className='p-4'>

          <h2 className='text-white text-xl'>
            {sales[3].title}
          </h2>

          <div className='flex justify-end mt-4'>

            <div className='flex'>

              <div className='bg-[#8bc53f] text-[28px] px-4'>
                {sales[3].discount}
              </div>

              <div className='bg-[#263645] px-3 py-1'>
                <p className='text-green-400'>
                  {sales[3].price}
                </p>
              </div>

            </div>

          </div>

        </div>

      </div>

    </div>

  </div>

</div>



  )
}

export default Component1