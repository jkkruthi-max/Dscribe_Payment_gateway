
# DScribePay – Payment Gateway Application

A responsive payment gateway application built using React.js that simulates online card payments with real-time validation, payment status handling, retry functionality, and transaction history.


## Live Demo

[Open DScribe Payment Gateway]
(https://dscribe-payment-gateway.vercel.app/)


## Features

- Cardholder name, card number, expiry date, CVV, and amount validation.
- Automatic card number formatting.
- Visa, Mastercard, and American Express detection.
- Live card preview.
- INR and USD currency support.
- Payment processing simulation.
- Success, Failed, and Timeout payment states.
- Retry functionality with a maximum of 3 attempts per transaction.
- Unique transaction IDs.
- Transaction history with timestamps.
- Transaction persistence using LocalStorage.
- Responsive mobile and desktop design.
- Prevention of duplicate payment submissions.

## Technologies Used

- React.js
- JavaScript
- Vite
- Zustand
- Lucide React
- HTML5
- CSS3
- Browser LocalStorage

## Project Structure

```text
src/
├── components/
│   ├── PaymentForm.jsx
│   ├── CardPreview.jsx
│   ├── StatusScreen.jsx
│   └── TransactionHistory.jsx
├── services/
│   └── mockGateway.js
├── store/
│   └── paymentStore.js
├── utils/
│   ├── validation.js
│   └── formatters.js
├── App.jsx
├── main.jsx
└── index.css
```

## Installation and Setup

1. Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

2. Navigate to the project folder:

```bash
cd Dscribe_Payment_gateway
```

3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

5. Open the local URL displayed in the terminal.

## Production Build

To create a production build:

```bash
npm run build
```

## Payment Testing

Use the following test card details:

| Field | Test Value |
|---|---|
| Cardholder Name | Kruthi |
| Card Number | 4242 4242 4242 4242 |
| Expiry Date | 12/28 |
| CVV | 123 |
| Amount | 500 |
| Currency | INR |

The application uses a simulated payment gateway. Payment outcomes are randomized:

- Success: 60%
- Failed: 25%
- Timeout: 15%

No real payments are processed.

## Author

Developed as part of the DScribe React.js Developer Intern assignment.

## Application Screenshots

### 1. Payment Form
![Payment Form](screenshots/Payment-form.png)

### 2. Successful Payment
![Payment Success](screenshots/Payment-sucess.png)

### 3. Transaction History
![Transaction History](screenshots/Transaction-history.png)

### 4. Failed Payment
![Payment Failed](screenshots/payment-failed.png)

### 5. Timeout Payment
![Payment timeout](screenshots/Timeout-screen.png)


### 6. Mobile Responsive View
![Mobile View](screenshots/Mobile-view.png)
