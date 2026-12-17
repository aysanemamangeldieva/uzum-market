import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Header from './header/header'
import Card from './card/card'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Header/>
      <main>
      <Card
       name="Ko'z uchun suvga chidamli podvodka Dip Eyeliner Black, 5.1 ml"
       price="37990"
       pricetag="2761 so'm"
       origin="40000"
       star="4.7"
       img="https://images.uzum.uz/d5fpf6bs2tab83saia20/t_product_540_high.jpg"/>
    
     <Card
       name="LUXVISAGE Lip Tint Aqua Gel Lab uchun tint ton 03 Deep Ruby"
       price="40590"
       pricetag="15561 so'm"
       origin="69000"
       star="4.8"
       img="https://images.uzum.uz/d86qivk9g1ktqmlo8ufg/t_product_540_high.jpg"/>
    
     <Card
       name="Qosh uchun gel-fiksator, Luxvisage Brow Laminator extreme fix 24h"
       price="43000"
       pricetag="16052 so'm"
       origin="80000"
       star="4.7"
       img="https://images.uzum.uz/d0pgdbj3uvph509vpntg/t_product_high.jpg"/>

       <Card
       name="Sensulu Mascara kiprik tush"
       price="180000"
       pricetag="44800 so'm"
       origin="300000"
       star="4.6"
       img="https://images.uzum.uz/d7osbpc9g1ktqmligogg/t_product_540_high.jpg"/>

       <Card
       name="Sezgir terini tozalash va postakne izlarini oqartirish uchun fermentli kukun, LIKATO"
       price="57000"
       pricetag="21280 so'm"
       star="4.9"
       img="https://images.uzum.uz/d77nkpq1146ojv9bh5lg/t_product_high.jpg"/>
       

       <Card
       name="Ko'z uchun suvga chidamli podvodka Dip Eyeliner Black, 5.1 ml"
       price="37990"
       pricetag="2761 so'm"
       origin="50000"
       star="4.6"
       img="https://images.uzum.uz/d5fpf6bs2tab83saia20/t_product_540_high.jpg"/>

       <Card
       name="Ko'z uchun suvga chidamli podvodka Dip Eyeliner Black, 5.1 ml"
       price="37990"
       pricetag="2761 so'm"
        origin="49000"
        star="4.7"
       img="https://images.uzum.uz/d5fpf6bs2tab83saia20/t_product_540_high.jpg"/>
      

       <Card
       name="Ko'z uchun suvga chidamli podvodka Dip Eyeliner Black, 5.1 ml"
       price="37990"
       pricetag="2761 so'm"
       origin="40000"
       star="4.8"
       img="https://images.uzum.uz/d5fpf6bs2tab83saia20/t_product_540_high.jpg"/>
</main>
    </>
  )
}

export default App
