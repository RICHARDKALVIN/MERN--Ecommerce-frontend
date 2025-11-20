import { Routes,Route } from 'react-router'
import { useEffect,useState } from 'react'
import axios from 'axios'
import {HomePage} from './pages/home/HomePage'
import { CheckoutPage } from './pages/checkout/CheckoutPage'
import {OrderPage} from './pages/order/OrderPage'
import { TrackingPage } from './pages/tracking/TrackingPage'
import './App.css'


function App() {
 const [cart ,setCart]=useState([]);

 useEffect(()=>{

  const fetchAppData = async ()=> {
  const cart= await axios.get('/api/cart-items?expand=product');
  setCart(cart.data);
  }
  fetchAppData();
   

 },[]);

  return (
    <>
    <Routes>
      <Route index element={ <HomePage cart={cart}/>}/>
      <Route path='/checkout' element={<CheckoutPage cart={cart} />} />
      <Route path='/orders' element={<OrderPage cart={cart} />} ></Route>
      <Route path='/tracking/:orderId/:productId' element={<TrackingPage cart={cart}/>} />

    </Routes>
   
    </>
  )
}

export default App
