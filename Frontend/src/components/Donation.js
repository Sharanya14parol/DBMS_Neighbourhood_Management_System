import React, { useState } from 'react';
import './Donation.css'; // Import the styles

const Donation = () => {
  const [formData, setFormData] = useState({
    name: '',
    event:'',
    amount: '',
    payType: '',
    bankName: '',
    transactionId: '',
    paymentDate: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // You can handle the form submission here (e.g., send the data to a server)
    console.log('Form Data:', formData);
  };

  const handleCancel = () => {
    setFormData({
      name: '',
      event:'',
      amount: '',
      payType: '',
      bankName: '',
      transactionId: '',
      paymentDate: '',
    });
  };

  return (
    <div className="contain">
   <nav className="navbar navbar-expand-lg navbarEvent">
        <div className="container-fluid">
          <a className="navbar-brand" href="#">
            Skyline Heights
          </a>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <a className="nav-link active" aria-current="page" href="/">
                  Home
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#">
                  View Events
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#">
                  View Announcements
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#">
                  Community Guidelines
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <form onSubmit={handleSubmit}>
        <h2>Donation Details</h2>
        <div className="form-group">
          <label>Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
          />
        </div>
        <div className="form-group">
          <label>Event</label>
          <input
            type="text"
            name="event"
            value={formData.event}
            onChange={handleChange}
          />
        </div>
        <div className="form-group">
          <label>Amount</label>
          <input
            type="number"
            name="amount"
            value={formData.amount}
            onChange={handleChange}
          />
        </div>
        <div className="form-group"style={{ display: 'flex', alignItems: 'center' }}>
          <label style={{ marginRight: '20px', fontWeight: 'bold' }}>Pay Type</label>
          <div style={{ display: 'flex', alignItems: 'center', marginRight: '30px' }}>
            <label htmlFor="debit"style={{ marginLeft: '5px', whiteSpace: 'nowrap' } }>Debit card</label>
            <input className='debit'
              type="radio"
              name="payType"
              value="DebitCard"
              checked={formData.payType === 'DebitCard'}
              onChange={handleChange}
            />
             </div>
            <div style={{ display: 'flex', alignItems: 'center' }}>
            <label htmlFor="credit" style={{ marginLeft: '10px',whiteSpace: 'nowrap' }}>Credit Card</label>
            <input className='credit'
              type="radio"
              name="payType"
              value="CreditCard"
              checked={formData.payType === 'CreditCard'}
              onChange={handleChange}
            />
            </div>
          </div>
        <div className="form-group">
          <label>Bank Name</label>
          <input
            type="text"
            name="bankName"
            value={formData.bankName}
            onChange={handleChange}
          />
        </div>
        <div className="form-group">
          <label>Transaction ID</label>
          <input
            type="text"
            name="transactionId"
            value={formData.transactionId}
            onChange={handleChange}
          />
        </div>
        <div className="form-group">
          <label>Payment Date</label>
          <input
            type="date"
            name="paymentDate"
            value={formData.paymentDate}
            onChange={handleChange}
          />
        </div>

        <div className="form-buttons">
          <button type="submit">Submit</button>
          <button type="button" onClick={handleCancel}>Cancel</button>
        </div>
      </form>

      <footer>
      
      </footer>
    </div>
  );
};

export default Donation;
