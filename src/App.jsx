import React from 'react'
import Header from './components/header/Header'
import Hero from './components/hero/Hero'
import Order from './components/order/Order'
import Clients from './components/clients/Clients'
import Discount from './components/discount/Discount'
import Questions from './components/questions/Questions'
import Footer from './components/footer/Footer'

const App = () => {
  return (
    <div>
      <Header/>
      <Hero/>
      <Order/>
      <Clients/>
      <Discount/>
      <Questions/>
      <Footer/>
    </div>
  )
}

export default App
