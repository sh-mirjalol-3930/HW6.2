import React from 'react'
import logo from './logo.svg'

const Header = () => {
  return (
    <header className='py-4 shadow-md'>
      <div className='container flex justify-between align-center'>
        <div className="flex items-center gap-8">
          <img src={logo} alt=""/>
           <ul className='flex gap-4 ml-4 items-center'>
            <li><a href="#">Услуги</a></li>
            <li><a href="#">Преимущества</a></li>
            <li><a href="#">Отзывы</a></li>
           </ul>
        </div>
        <div className="flex gap-4 items-center">
          <a href="#">Войти</a>
          <button className='p-2 bg-[#1D4ED8] text-white rounded-md px-5'>Быстрый заказ</button>
        </div>
      </div>
    </header>
  )
}

export default Header
