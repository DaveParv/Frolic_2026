import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "../css/home.css";
import { useNavigate } from "react-router-dom";

function MakePayment() {

  const [method, setMethod] = useState("");
  const [upiId, setUpiId] = useState("");
  const [nbUser, setNbUser] = useState("");
  const [nbPass, setNbPass] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [cardName, setCardName] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    // UPI
    if (method === "upi") {
      if (!upiId) {
        alert("Enter UPI ID");
        return;
      }

      alert("Processing payment... Please wait 1 minute");

      setTimeout(() => {
        alert("Payment Successful ✅ \nYour Group request has been sent to Admin.");
        navigate("/dashboard");
      }, 60000);
    }

    // Net Banking
    if (method === "netbanking") {
      if (!nbUser || !nbPass) {
        alert("Enter Net Banking credentials");
        return;
      }

      alert("Payment Successful ✅ \nYour Group request has been sent to Admin.");
      navigate("/dashboard");
    }

    // Card
    if (method === "card") {
      if (!/^\d{16}$/.test(cardNumber)) {
        alert("Card number must be 16 digits");
        return;
      }

      if (!cardName) {
        alert("Enter card holder name");
        return;
      }

      if (!/^\d{3}$/.test(cvv)) {
        alert("CVV must be 3 digits");
        return;
      }

      const today = new Date();
      const expDate = new Date(expiry);

      if (expDate <= today) {
        alert("Expiry date must be future");
        return;
      }

      alert("Payment Successful ✅ \nYour Group request has been sent to Admin.");
      navigate("/dashboard");
    }
  };

  return (
    <>


     <link href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.css" rel="stylesheet"></link>

      {/* Header */}
      <section className="page-header">
        <div className="container text-center">
          <h1 className="page-title">Make Payment</h1>
          <p className="page-subtitle">Choose payment method</p>
        </div>
      </section>

      {/* Payment Form */}
      <section className="container my-5">
        <div className="row justify-content-center">
          <div className="col-lg-6">
            <div className="card shadow p-4">

              <form onSubmit={handleSubmit}>

                {/* Payment Method */}
                <div className="mb-3">
                  <label className="form-label fw-semibold">
                    Select Payment Method
                  </label>
                  <br />

                  <input
                    type="radio"
                    name="payment"
                    value="upi"
                    onChange={(e) => setMethod(e.target.value)}
                    required
                  /> UPI <br />

                  <input
                    type="radio"
                    name="payment"
                    value="netbanking"
                    onChange={(e) => setMethod(e.target.value)}
                  /> Net Banking <br />

                  <input
                    type="radio"
                    name="payment"
                    value="card"
                    onChange={(e) => setMethod(e.target.value)}
                  /> Card
                </div>

                {/* UPI */}
                {method === "upi" && (
                  <div className="mb-3">
                    <label className="form-label">UPI ID</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="example@upi"
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                    />
                  </div>
                )}

                {/* Net Banking */}
                {method === "netbanking" && (
                  <>
                    <div className="mb-3">
                      <label className="form-label">User ID</label>
                      <input
                        type="text"
                        className="form-control"
                        value={nbUser}
                        onChange={(e) => setNbUser(e.target.value)}
                      />
                    </div>

                    <div className="mb-3">
                      <label className="form-label">Password</label>
                      <input
                        type="password"
                        className="form-control"
                        value={nbPass}
                        onChange={(e) => setNbPass(e.target.value)}
                      />
                    </div>
                  </>
                )}

                {/* Card */}
                {method === "card" && (
                  <>
                    <div className="mb-3">
                      <label className="form-label">Card Number</label>
                      <input
                        type="text"
                        className="form-control"
                        maxLength="16"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value)}
                      />
                    </div>

                    <div className="mb-3">
                      <label className="form-label">Card Holder Name</label>
                      <input
                        type="text"
                        className="form-control"
                        value={cardName}
                        onChange={(e) => setCardName(e.target.value)}
                      />
                    </div>

                    <div className="mb-3">
                      <label className="form-label">Expiry Date</label>
                      <input
                        type="month"
                        className="form-control"
                        value={expiry}
                        onChange={(e) => setExpiry(e.target.value)}
                      />
                    </div>

                    <div className="mb-3">
                      <label className="form-label">CVV</label>
                      <input
                        type="password"
                        className="form-control"
                        maxLength="3"
                        value={cvv}
                        onChange={(e) => setCvv(e.target.value)}
                      />
                    </div>
                  </>
                )}

                {/* Button */}
                <div className="d-grid mt-4">
                  <button type="submit" className="btn btn-primary-custom btn-lg">
                    Pay Now
                  </button>
                </div>

              </form>

            </div>
          </div>
        </div>
      </section>

    </>
  );
}

export default MakePayment;