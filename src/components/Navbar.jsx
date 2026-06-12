import React from 'react'
import { Link } from 'react-router-dom'
import { Bell } from 'lucide-react'

const Navbar = () => {

  const savedUser = localStorage.getItem('steamUser')

  return (
    <nav className='flex justify-between items-center bg-[#07111c] text-[#DCDEDF] px-[100px] h-[120px]'>

      <div className='flex items-center'>

        <img
          className='w-[176px] h-[44px] mr-[40px]'
          src='https://store.fastly.steamstatic.com/public/shared/images/header/logo_steam.svg?t=962016'
          alt=''
        />

        <li className='list-none flex gap-8'>

          <Link
            to='/products'
            className='text-[18px] hover:text-white transition'
          >
            МАГАЗИН
          </Link>

          <Link
            to=''
            className='text-[18px] hover:text-white transition'
          >
            СООБЩЕСТВО
          </Link>

          <Link
            to=''
            className='text-[18px] hover:text-white transition'
          >
            ПОЛЬЗОВАТЕЛЬ
          </Link>

          <Link
            to=''
            className='text-[18px] hover:text-white transition'
          >
            ЧАТ
          </Link>

          <Link
            to=''
            className='text-[18px] hover:text-white transition'
          >
            ПОДДЕРЖКА
          </Link>

        </li>

      </div>

      <div className='flex items-center gap-6'>

        <div className='relative cursor-pointer hover:text-white transition'>

          <Bell size={22} />

          <div className='absolute top-0 right-0 w-[8px] h-[8px] bg-[#66c0f4] rounded-full'></div>

        </div>

        {!savedUser ? (

          <Link
            to='/login'
            className='bg-[#5c7e10] hover:bg-[#6e9420] transition px-5 py-2 rounded text-white text-[14px]'
          >
            Войти
          </Link>

        ) : (

        <div className='flex items-center gap-3 cursor-pointer'>

        <img
            className='w-[38px] h-[38px] rounded-full object-cover'
            src='https://i.pinimg.com/736x/23/d1/8a/23d18a5066e3428e384cf262e80bdc68.jpg'
            alt=''
        />

        <p className='text-white text-[15px]'>
            {savedUser}
        </p>

        <button
            onClick={() => {
            localStorage.removeItem('steamUser')
            window.location.reload()
            }}
            className='text-gray-400 hover:text-white text-[14px]'
        >
            Выйти
        </button>

</div>

        )}

      </div>

    </nav>
  )
}

export default Navbar