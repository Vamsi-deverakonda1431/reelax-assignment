import './OrderSummary.css'

const OrderSummary = () => {
  return (
    <div className="order-summary">

      <h2>Order Summary</h2>

      <div className="plan-card">
        <div>
          <h3>₹4,999/month</h3>
          <p>Includes 5,000 credits/mo.</p>
        </div>

        <div className="plan-badge">
          Startup
        </div>
      </div>

      <button className="upgrade-plan-btn">
        Upgrade to Growth Plan
      </button>

      <div className="wallet-card">
        <div>
          <h4>Wallet Balance</h4>
          <p>₹500.00 available</p>
        </div>

        <button>Apply</button>
      </div>

      <div className="coupon-section">

        <h4>Apply Coupon</h4>

        <div className="coupon-input">
          <input type="text" placeholder="Enter coupon code" />
          <button>Apply</button>
        </div>

        <div className="coupon-card active">
          <div>
            <h5>WELCOME20</h5>
            <p>20% off on your first month</p>
          </div>

          <input type="radio" checked readOnly />
        </div>

        <div className="coupon-card">
          <div>
            <h5>ANNUAL50</h5>
            <p>50% off on annual plans</p>
          </div>

          <input type="radio" readOnly />
        </div>

      </div>

      <div className="price-details">

        <div className="price-row">
          <span>Subtotal</span>
          <span>₹14,999.00</span>
        </div>

        <div className="price-row">
          <span>Tax (18% GST)</span>
          <span>₹1,079.64</span>
        </div>

      </div>

      <div className="total-row">
        <span>Total due today</span>
        <h2>16,078.64</h2>
      </div>

      <button className="payment-btn">
        Proceed to Payment
      </button>

    </div>
  )
}

export default OrderSummary