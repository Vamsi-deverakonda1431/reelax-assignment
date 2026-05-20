import './BillingForm.css'

const BillingForm = () => {
  return (
    <div className="billing-form">

      <div className="form-header">
        <p className="back-link">← Back to plans</p>
        <h2>Review your details</h2>
        <h3>Billing Information</h3>
      </div>

      <div className="form-grid">

        <div className="form-group">
          <label>Company Name</label>
          <input type="text" placeholder="Company Name" />
        </div>

        <div className="form-group">
          <label>Email</label>
          <input type="email" placeholder="Email" />
        </div>

        <div className="form-group">
          <label>GST Number (Optional)</label>
          <input type="text" placeholder="GST Number" />
        </div>

        <div className="form-group">
          <label>PAN Number (Optional)</label>
          <input type="text" placeholder="PAN Number" />
        </div>

        <div className="form-group">
          <label>Premise/House no.</label>
          <input type="text" placeholder="Premise/House no." />
        </div>

        <div className="form-group">
          <label>Street</label>
          <input type="text" placeholder="Street" />
        </div>

        <div className="form-group">
          <label>State</label>
          <select>
            <option>Select state</option>
          </select>
        </div>

        <div className="form-group">
          <label>City</label>
          <select>
            <option>Select city</option>
          </select>
        </div>

        <div className="form-group">
          <label>Country</label>
          <input type="text" placeholder="India" />
        </div>

        <div className="form-group">
          <label>Pin Code</label>
          <input type="text" placeholder="Pincode" />
        </div>

      </div>

      <div className="form-buttons">
        <button className="cancel-btn">
          Cancel
        </button>

        <button className="save-btn">
          Save Details
        </button>
      </div>

    </div>
  )
}

export default BillingForm