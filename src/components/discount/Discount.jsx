import React from 'react'
import pic1 from './pic1.png'

const Discount = () => {
  return (
    <div className="mt-[50px] p-[20px]">
      <div className="container flex justify-between p-[20px] bg-[#0058FF] items-center rounded-[40px] my-[50px]">
        <div className="flex p-[60px] text-white flex-col gap-[20px] items-baseline">
            <h2 className='text-[40px] font-[500]'>Скидки до 50% <br /> в нашем телеграм-канале</h2>
            <p className='text-[20px] mt-[-20px]'>Раздаем промокоды в Telegram каждую неделю</p>
            <button className='bg-[#2C75FF] p-[20px] text-[19px] rounded-[5px] px-[40px]'>Получить промокод</button>
        </div>
        <img src={pic1} alt="" />
      </div>
    </div>
  )
}

export default Discount
