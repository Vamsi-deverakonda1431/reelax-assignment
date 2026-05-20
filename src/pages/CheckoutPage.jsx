import './CheckoutPage.css'

import BillingForm from '../components/BillingForm/BillingForm'
import OrderSummary from '../components/OrderSummary/OrderSummary'

const CheckoutPage = () => {
  return (
    <main className="checkout-page">

      <div className="left-section">
        <BillingForm />
      </div>

      <div className="right-section">
        <OrderSummary />
      </div>

    </main>
  )
}

export default CheckoutPage