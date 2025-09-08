import React from 'react'
import instagram from './instagram.svg'
import wk from './wk.svg'
import tiktok from './tiktok.svg'
import telegram from './telegram.svg'
import youtube from './youtube.svg'
import facebook from './facebook.svg'
import twitter from './twitter.svg'
import twitch from './twitch.svg'

const Order = () => {
  return (
    <div className="bg-[#0058FF] py-[50px]">
      <div className="container">
        <h2 className='text-center text-white font-bold text-[30px]'>Быстрый заказ</h2>
        <div className="flex gap-[20px] justify-between pr-[20px] items-center bg-white rounded-[10px] mt-[30px]">
          <img src={instagram} alt="" />
          <img src={wk} alt="" />
          <img src={tiktok} alt="" />
          <img src={telegram} alt="" />
          <img src={youtube} alt="" />
          <img src={facebook} alt="" />
          <img src={twitter} alt="" />
          <img src={twitch} alt="" />
        </div>
        <div className="flex flex-wrap mt-[20px] gap-[20px]">
          <div className="w-[243px] flex flex-col items-center text-[18px] rounded-[16px] p-[40px] text-center my-[5px] bg-white">
            <b className='text-[24px]'>🙋‍♂️‍</b>
            <b>Подписчики</b>
          </div>
          <div className="w-[243px] flex flex-col items-center text-[18px] rounded-[16px] p-[40px] text-center my-[5px] bg-white">
            <b className='text-[24px]'>❤️</b>
            <b>Лайки</b>
          </div>
          <div className="w-[243px] flex flex-col items-center text-[18px] rounded-[16px] p-[40px] text-center my-[5px] bg-white">
            <b className='text-[24px]'>👀</b>
            <b>Просмотры</b>
          </div>
          <div className="w-[243px] flex flex-col items-center text-[18px] rounded-[16px] p-[40px] text-center my-[5px] bg-white">
            <b className='text-[24px]'>💬</b>
            <b>Комментарии</b>
          </div>
          <div className="w-[243px] flex flex-col items-center text-[18px] rounded-[16px] p-[40px] text-center my-[5px] bg-white">
            <b className='text-[24px]'>📷</b>
            <b>Просмотры</b>
          </div>
          <div className="w-[243px] flex flex-col items-center text-[18px] rounded-[16px] p-[40px] text-center my-[5px] bg-white">
            <b className='text-[24px]'>💁‍♀️</b>
            <b>Зрители в прямой эфир</b>
          </div>
          <div className="w-[243px] flex flex-col items-center text-[18px] rounded-[16px] p-[40px] text-center my-[5px] bg-white">
            <b className='text-[24px]'>📈</b>
            <b>Статистика</b>
          </div>
          <div className="w-[243px] flex flex-col items-center text-[18px] rounded-[16px] p-[40px] text-center my-[5px] bg-white">
            <b className='text-[24px]'>🎬</b>
            <b>IGTV</b>
          </div>
          <div className="w-[243px] flex flex-col items-center text-[18px] rounded-[16px] p-[40px] text-center my-[5px] bg-white">
            <b className='text-[24px]'>💥</b>
            <b>Reels</b>
          </div>
          

        </div>
      </div>
    </div>
  )
}

export default Order
