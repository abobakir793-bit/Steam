import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Login = () => {
  const [nickname, setNickname] = useState('')
  const [password, setPassword] = useState('')

  const navigate = useNavigate()

  const handleLogin = () => {
    if (!nickname || !password) return

    localStorage.setItem('steamUser', nickname)

    window.location.href = '/products'
  }

  return (
    <div className='min-h-screen bg-[#101822] text-white'>

      <div
        className='w-full h-[750px] bg-cover bg-center flex justify-center'
        style={{
          backgroundImage:
            "url('https://community.fastly.steamstatic.com/public/shared/images/joinsteam/new_login_bg_strong_mask.jpg')",
        }}
      >

        <div className='w-full max-w-[1200px] pt-[120px] ml-[300px]'>

          <h1 className='text-[46px] font-bold mb-10'>
            Sign in
          </h1>

          <div className='bg-[#181a21] w-[900px] p-10 flex justify-between rounded'>

            {/* LEFT */}
            <div className='w-[430px]'>

              <p className='text-[#1999ff] text-[13px] font-bold mb-2'>
                SIGN IN WITH ACCOUNT NAME
              </p>

              <input
                type='text'
                value={nickname}
                onChange={(e) => setNickname(e.target.value)}
                className='w-full h-[50px] bg-[#32353c] px-4 outline-none mb-6'
              />

              <p className='text-[#afafaf] text-[13px] font-bold mb-2'>
                PASSWORD
              </p>

              <input
                type='password'
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className='w-full h-[50px] bg-[#32353c] px-4 outline-none mb-6'
              />

              <button
                onClick={handleLogin}
                className='w-full h-[52px] bg-gradient-to-r from-[#06bfff] to-[#2d73ff] rounded text-[20px]'
              >
                Sign in
              </button>

            </div>

            <div className='flex flex-col items-center'>

              <p className='text-[#1999ff] text-[13px] font-bold mb-4'>
                OR SIGN IN WITH QR
              </p>

              <img
                className='w-[220px] rounded'
                src='https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=Steam'
                alt=''
              />

            </div>

          </div>

        </div>

      </div>

    </div>
  )
}

export default Login