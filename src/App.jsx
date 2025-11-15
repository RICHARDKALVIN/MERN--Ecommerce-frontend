import { Routes,Route } from 'react-router'
import { useEffect,useState } from 'react'
import axios from 'axios'
import {HomePage} from './pages/home/HomePage'
import { CheckoutPage } from './pages/checkout/CheckoutPage'
import {OrderPage} from './pages/OrderPage'
import { TrackingPage } from './pages/TrackingPage'
import './App.css'


function App() {
 const [cart ,setCart]=useState([]);

 useEffect(()=>{
  axios.get('/api/cart-items?expand=product')
    .then((cart)=>{setCart(cart.data) });
   

 },[]);

  return (
    <>
    <Routes>
      <Route index element={ <HomePage cart={cart}/>}/>
      <Route path='/checkout' element={<CheckoutPage cart={cart} />} />
      <Route path='/orders' element={<OrderPage cart={cart} />} ></Route>
      <Route path='/tracking' element={<TrackingPage/>} />

    </Routes>
   
    </>
  )
}

export default App
