import React from 'react'
import pic1 from './pic1.png'

const Hero = () => {
  return (
    <div className='py-[80px]'>
      <div className="container flex justify-between items-center">
        <div className="flex flex-col w-[670px] items-baseline gap-[20px]">
            <h1 className='text-[45px] font-bold mb-4'>Продвижение во всех соцсетях за пару кликов</h1>
            <p className='text-[20px]'>Получайте подписчиков, лайки, репосты, просмотры, прослушивания и любую другую активность на свои профили в социальных сетях по самым низким ценами на рынке и в самые быстрые сроки!</p>
            <button className='p-2 bg-[#1D4ED8] text-[20px] text-white rounded-md px-5 items-center'>Начать продвижение</button>
        </div>
        <img src={pic1} alt="" />
      </div>
    </div>
  )
}

export default Hero
