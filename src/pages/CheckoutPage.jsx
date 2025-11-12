import { HeaderComponent } from '../components/HeaderComponent';
import axios from 'axios'
import dayjs from 'dayjs'
import {money} from '../utils/money';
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
        <div className="order-summary">
          {  deliveryOptions.length >0 &&
            cart.map((cartItem)=>{

              const selectedDeliverOption = deliveryOptions.find((option)=>{
                return option.id === cartItem.deliveryOptionId;
              });

              return (
                <div key={cartItem.productId} className="cart-item-container">
            <div className="delivery-date">
              Delivery date: {dayjs( selectedDeliverOption.estimatedDeliveryTimeMs).format('dddd, MMMM D')}
            </div>

            <div className="cart-item-details-grid">
              <img className="product-image"
                src={cartItem.product.image} />

              <div className="cart-item-details">
                <div className="product-name">
                  {cartItem.product.name}
                </div>
                <div className="product-price">
                  ₹{((cartItem.product.priceCents*87)/100).toFixed(2)}
                </div>
                <div className="product-quantity">
                  <span>
                    Quantity: <span className="quantity-label">{cartItem.quantity}</span>
                  </span>
                  <span className="update-quantity-link link-primary">
                    Update
                  </span>
                  <span className="delete-quantity-link link-primary">
                    Delete
                  </span>
                </div>
              </div>

              <div className="delivery-options">
                <div className="delivery-options-title">
                  Choose a delivery option:
                </div>
                {
                  deliveryOptions.map((option)=>{
                    let priceString ='FREE Shipping';

                    if(option.priceCents>0){
                      priceString = `₹ ${((option.priceCents*87)/100).toFixed(2)} - Shipping`; 
                      }
                    return (
                      
                    <div key={option.id} className="delivery-option">
                      <input type="radio" checked={option.id === cartItem.deliveryOptionId}
                        className="delivery-option-input"
                        name={`delivery-option-${cartItem.productId}`} />
                      <div>
                        <div className="delivery-option-date">
                          {dayjs(option.estimatedDeliveryTimeMs).format('dddd,MMMM,D')}
                        </div>
                        <div className="delivery-option-price">
                          {priceString}
                        </div>
                      </div>
                    </div>

                    );

                  })
                }


              </div>
            </div>
          </div>

              );

            })
          }

          

         
        </div>

        <div className="payment-summary">
            <div className="payment-summary-title">
              Payment Summary
            </div>

            {paymentsummery &&(
              <>
              <div className="payment-summary-row">
              <div>Items ({paymentsummery.totalItems}):</div>
              <div className="payment-summary-money">${money(paymentsummery.productCostCents)}</div>
            </div>

            <div className="payment-summary-row">
              <div>Shipping &amp; handling:</div>
              <div className="payment-summary-money">₹{money(paymentsummery.shippingCostCents)}</div>
            </div>

            <div className="payment-summary-row subtotal-row">
              <div>Total before tax:</div>
              <div className="payment-summary-money">₹{money(paymentsummery.totalCostBeforeTaxCents)}</div>
            </div>

            <div className="payment-summary-row">
              <div>Estimated tax (10%):</div>
              <div className="payment-summary-money">₹{money(paymentsummery.taxCents)}</div>
            </div>

            <div className="payment-summary-row total-row">
              <div>Order total:</div>
              <div className="payment-summary-money">${paymentsummery.taxCents}</div>
            </div>

            <button className="place-order-button button-primary">
              Place your order
            </button>
            </>
            
          )

          }

            
        </div>
      </div>
    </div>
</>
);
}