
import { useState, useEffect } from "react";
import CardPreview from "./CardPreview";

import {
  getCardType,
  validateName,
  validateCardNumber,
  validateExpiry,
  validateCVV,
  validateAmount,
} from "../utils/validation";

import {
  formatCardNumber,
  formatExpiry,
  formatCVV,
} from "../utils/formatters";

const initialForm = {
  cardName: "",
  cardNumber: "",
  expiry: "",
  cvv: "",
  amount: "",
  currency: "INR",
};

function PaymentForm({ onSubmit, isProcessing, resetKey = 0 }) {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  // Clear the form when a new payment is started
  useEffect(() => {
    setForm(initialForm);
    setErrors({});
    setTouched({});
  }, [resetKey]);

  const cardType = getCardType(form.cardNumber);

  const validators = {
    cardName: validateName,
    cardNumber: validateCardNumber,
    expiry: validateExpiry,
    cvv: (value) => validateCVV(value, cardType),
    amount: validateAmount,
  };

  const validateField = (name, value) => {
    const error = validators[name](value);

    setErrors((prev) => ({
      ...prev,
      [name]: error,
    }));

    return error;
  };

  const handleChange = (name, value) => {
    let formattedValue = value;

    if (name === "cardNumber") {
      formattedValue = formatCardNumber(value);
    }

    if (name === "expiry") {
      formattedValue = formatExpiry(value);
    }

    if (name === "cvv") {
      formattedValue = formatCVV(value, cardType);
    }

    const updatedForm = {
      ...form,
      [name]: formattedValue,
    };

    setForm(updatedForm);

    if (touched[name] && validators[name]) {
      const error =
        name === "cvv"
          ? validateCVV(
              formattedValue,
              getCardType(updatedForm.cardNumber)
            )
          : validators[name](formattedValue);

      setErrors((prev) => ({
        ...prev,
        [name]: error,
      }));
    }

    if (name === "cardNumber" && touched.cvv) {
      setErrors((prev) => ({
        ...prev,
        cvv: validateCVV(
          form.cvv,
          getCardType(formattedValue)
        ),
      }));
    }
  };

  const handleBlur = (name) => {
    setTouched((prev) => ({
      ...prev,
      [name]: true,
    }));

    validateField(name, form[name]);
  };

  const isValid =
    !validateName(form.cardName) &&
    !validateCardNumber(form.cardNumber) &&
    !validateExpiry(form.expiry) &&
    !validateCVV(form.cvv, cardType) &&
    !validateAmount(form.amount);

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!isValid || isProcessing) return;

    onSubmit({
      cardName: form.cardName.trim(),
      cardNumber: form.cardNumber.replace(/\s/g, ""),
      expiry: form.expiry,
      cvv: form.cvv,
      amount: Number(form.amount),
      currency: form.currency,
      cardType,
    });
  };

  const renderError = (name) =>
    errors[name] && touched[name] ? (
      <small id={`${name}-error`} className="field-error">
        {errors[name]}
      </small>
    ) : null;

  return (
    <div className="payment-layout">
      <div className="payment-form-container">
        <h2>Payment Details</h2>

        <p className="form-subtitle">
          Enter your card details to complete your payment.
        </p>

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label htmlFor="cardName">Cardholder Name</label>

            <input
              id="cardName"
              type="text"
              placeholder="Enter cardholder name"
              value={form.cardName}
              onChange={(e) =>
                handleChange("cardName", e.target.value)
              }
              onBlur={() => handleBlur("cardName")}
              aria-invalid={!!errors.cardName && !!touched.cardName}
              aria-describedby="cardName-error"
              disabled={isProcessing}
            />

            {renderError("cardName")}
          </div>

          <div className="form-group">
            <label htmlFor="cardNumber">Card Number</label>

            <input
              id="cardNumber"
              type="text"
              inputMode="numeric"
              placeholder="4242 4242 4242 4242"
              value={form.cardNumber}
              onChange={(e) =>
                handleChange("cardNumber", e.target.value)
              }
              onBlur={() => handleBlur("cardNumber")}
              aria-invalid={!!errors.cardNumber && !!touched.cardNumber}
              aria-describedby="cardNumber-error"
              disabled={isProcessing}
            />

            {cardType !== "Unknown" && (
              <span className="card-type-label">{cardType}</span>
            )}

            {renderError("cardNumber")}
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="expiry">Expiry Date</label>

              <input
                id="expiry"
                type="text"
                inputMode="numeric"
                placeholder="MM/YY"
                maxLength={5}
                value={form.expiry}
                onChange={(e) =>
                  handleChange("expiry", e.target.value)
                }
                onBlur={() => handleBlur("expiry")}
                aria-invalid={!!errors.expiry && !!touched.expiry}
                aria-describedby="expiry-error"
                disabled={isProcessing}
              />

              {renderError("expiry")}
            </div>

            <div className="form-group">
              <label htmlFor="cvv">CVV</label>

              <input
                id="cvv"
                type="password"
                inputMode="numeric"
                placeholder="***"
                value={form.cvv}
                onChange={(e) =>
                  handleChange("cvv", e.target.value)
                }
                onBlur={() => handleBlur("cvv")}
                aria-invalid={!!errors.cvv && !!touched.cvv}
                aria-describedby="cvv-error"
                disabled={isProcessing}
              />

              {renderError("cvv")}
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="amount">Payment Amount</label>

            <div className="amount-row">
              <select
                value={form.currency}
                onChange={(e) =>
                  handleChange("currency", e.target.value)
                }
                aria-label="Select currency"
                disabled={isProcessing}
              >
                <option value="INR">INR (₹)</option>
                <option value="USD">USD ($)</option>
              </select>

              <input
                id="amount"
                type="number"
                min="0.01"
                step="0.01"
                placeholder="Enter amount"
                value={form.amount}
                onChange={(e) =>
                  handleChange("amount", e.target.value)
                }
                onBlur={() => handleBlur("amount")}
                aria-invalid={!!errors.amount && !!touched.amount}
                aria-describedby="amount-error"
                disabled={isProcessing}
              />
            </div>

            {renderError("amount")}
          </div>

          <button
            type="submit"
            className="primary-btn pay-button"
            disabled={!isValid || isProcessing}
          >
            {isProcessing ? "Processing..." : "Pay Now"}
          </button>

          <p className="secure-note">
            Your payment is being handled by a simulated payment gateway.
          </p>
        </form>
      </div>

      <div className="preview-container">
        <h2>Card Preview</h2>

        <CardPreview
          cardNumber={form.cardNumber}
          cardName={form.cardName}
          expiry={form.expiry}
          cardType={cardType}
        />
      </div>
    </div>
  );
}

export default PaymentForm;
