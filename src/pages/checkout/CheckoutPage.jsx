import { HeaderComponent } from '../../components/HeaderComponent';
import axios from 'axios'
import { OrderSummary } from './OrderSummery';
import { PaymentSummery } from './PaymentSummary';
import { useState,useEffect } from 'react';
import './Checkout-header.css';
import './Checkout-page.css';
export function CheckoutPage({cart}){
  const [paymentsummery ,setPaymentSummery] =useState(null);

  const [deliveryOptions,setDeliveryOptions] =useState([]);
  useEffect(()=>{
    axios.get('api/delivery-options?expand=estimatedDeliveryTime')
    .then((respone)=>{
      setDeliveryOptions(respone.data);
    });

    axios.get('api/payment-summary')
    .then((respone)=>{
      setPaymentSummery(respone.data);
      
    });
  },[]);
 

return (
<>
   <title>checkout</title>
     <HeaderComponent cart={cart}/>

    <div className="checkout-page">
      <div className="page-title">Review your order</div>

      <div className="checkout-grid">
        <OrderSummary cart={cart} deliveryOptions={deliveryOptions}/>
         < PaymentSummery  paymentsummery={paymentsummery } />
        
      </div>
    </div>
</>
);
}