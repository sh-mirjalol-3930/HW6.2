import React from 'react'
import logo from '../header/logo.svg'
import carts from '../discount/carts.svg'

const Footer = () => {
  return (
    <footer className='bg-[#F8F8F9] py-[40px] mt-[50px]'>
        <div className="container flex justify-between">
            <div className="flex w-[400px] gap-[10px] items-baseline flex-col">
                <img src={logo} alt="" />
                <p className='fotn-[200] text-[16px] text-[#000000CC]'>SMMFLOW - сервис, где вы сможете приобрести качественное продвижение в социальных сетях по выгодным ценам.</p>
                <img src={carts} alt="" />
            </div>
            <div className="flex w-[300px] ml-[100px] gap-[10px] items-baseline flex-col">
                <p>Каталог услуг</p>
                <p>Преимущества</p>
                <p>Отзывы</p>
            </div>
            <div className="flex w-[400px] gap-[10px] items-baseline flex-col">
                <p>Политика конфиденциальности</p>
                <p>Публичная оферта</p>
                <p>Пользовательское соглашение</p>
                <p>Правила сервиса</p>
                <p>Контакты</p>
            </div>
            <div className="flex w-[400px] gap-[10px] items-baseline flex-col">
                <b>Нужна помощь?</b>
                <button className='bg-[#EBEBEB] p-[10px] rounded-md'>Онлайн-чат</button>
                <p>support@smmflow.net</p>
            </div>
        </div>
    </footer>
  )
}

export default Footer
