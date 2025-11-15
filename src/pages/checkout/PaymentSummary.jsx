
import {money} from '../../utils/money';
export function PaymentSummery({paymentsummery }){
    return (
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

    );
}