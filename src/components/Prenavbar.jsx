import React, { useState } from 'react'
import { Search, Star, ChevronDown } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { games } from '../data/products'

const BottomNavbar = () => {
  const [search, setSearch] = useState('')
  const navigate = useNavigate()

  const handleSearch = () => {
    const game = games.find((item) =>
      item.mame.toLowerCase().includes(search.toLowerCase())
    )

    if (game) {
      navigate(`/product/${game.id}`)
    }
  }

  return (
    <div className='w-full bg-[#171a21] border-y border-[#2a475e] shadow-lg'>
      <div className='max-w-[1400px] mx-auto flex items-center justify-between px-5 py-1'>
        
        {/* LEFT */}
        <div className='flex items-center gap-10 text-[15px] text-[#dcdedf] font-medium'>
          
          <div className='flex items-center gap-1 cursor-pointer hover:text-[#66c0f4] transition'>
            <p>Просмотр</p>
            <ChevronDown size={16} />
          </div>

          <div className='flex items-center gap-1 cursor-pointer hover:text-[#66c0f4] transition'>
            <p>Рекомендации</p>
            <ChevronDown size={16} />
          </div>

          <div className='flex items-center gap-1 cursor-pointer hover:text-[#66c0f4] transition'>
            <p>Категории</p>
            <ChevronDown size={16} />
          </div>

          <div className='flex items-center gap-1 cursor-pointer hover:text-[#66c0f4] transition'>
            <p>Способы игры</p>
            <ChevronDown size={16} />
          </div>

          <div className='flex items-center gap-1 cursor-pointer hover:text-[#66c0f4] transition'>
            <p>Особые разделы</p>
            <ChevronDown size={16} />
          </div>
        </div>

        {/* RIGHT */}
        <div className='flex items-center gap-6'>
          
          {/* SEARCH */}
          <div className='flex items-center overflow-hidden rounded-sm border border-[#316282]'>
            <input
              type='text'
              placeholder='Поиск по магазину'
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
              className='w-[360px] h-[40px] bg-[#1B2838] px-4 text-white placeholder:text-[#c7d5e0] outline-none'
            />

            <button
              onClick={handleSearch}
              className='w-[45px] h-[40px] bg-[#66c0f4] flex items-center justify-center hover:brightness-110 transition'
            >
              <Search size={20} color='white' />
            </button>
          </div>

          {/* WISHLIST */}
          <div className='flex items-center gap-2 text-[#dcdedf] cursor-pointer hover:text-[#66c0f4] transition whitespace-nowrap'>
            <Star size={18} />
            <p>Список желаемого 15</p>
          </div>

        </div>
      </div>
    </div>
  )
}

export default BottomNavbar