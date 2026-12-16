
import { useRef, useState } from "react";
import { ShieldCheck, CreditCard } from "lucide-react";

import PaymentForm from "./components/PaymentForm";
import StatusScreen from "./components/StatusScreen";
import TransactionHistory from "./components/TransactionHistory";

import { mockGateway } from "./services/mockGateway";
import { usePaymentStore } from "./store/paymentStore";

function App() {
  const {
    status,
    transactions,
    attemptCount,
    setStatus,
    setAttemptCount,
    addOrUpdateTransaction,
    resetPayment,
  } = usePaymentStore();

  const [currentPayment, setCurrentPayment] = useState(null);
  const [selectedTransaction, setSelectedTransaction] = useState(null);
  const [message, setMessage] = useState("");
  const [resetKey, setResetKey] = useState(0);

  const controllerRef = useRef(null);
  const timeoutRef = useRef(null);
  const runningRef = useRef(false);

  const processPayment = async (paymentData, isRetry = false) => {
    if (runningRef.current) return;

    runningRef.current = true;

    const transactionId = isRetry
      ? currentPayment.transactionId
      : crypto.randomUUID();

    const currentAttempt = isRetry ? attemptCount + 1 : 1;

    if (!isRetry) {
      setCurrentPayment({
        ...paymentData,
        transactionId,
      });
    }

    setAttemptCount(currentAttempt);
    setStatus("Processing");
    setMessage("");

    const controller = new AbortController();
    controllerRef.current = controller;

    timeoutRef.current = setTimeout(() => {
      controller.abort();
    }, 6000);

    try {
      const result = await mockGateway(
        {
          ...paymentData,
          transactionId,
        },
        controller.signal
      );

      setStatus(result.status);
      setMessage(result.message);

      addOrUpdateTransaction({
        id: transactionId,
        amount: paymentData.amount,
        currency: paymentData.currency,
        status: result.status,
        timestamp: new Date().toISOString(),
        attemptCount: currentAttempt,
        message: result.message,
      });
    } catch (error) {
      const isTimeout = error.name === "AbortError";

      setStatus(isTimeout ? "Timeout" : "Failed");

      setMessage(
        isTimeout
          ? "The payment gateway did not respond within 6 seconds."
          : "A network error occurred. Please try again."
      );

      addOrUpdateTransaction({
        id: transactionId,
        amount: paymentData.amount,
        currency: paymentData.currency,
        status: isTimeout ? "Timeout" : "Failed",
        timestamp: new Date().toISOString(),
        attemptCount: currentAttempt,
        message: isTimeout
          ? "Payment request timed out."
          : "Network error occurred.",
      });
    } finally {
      clearTimeout(timeoutRef.current);
      controllerRef.current = null;
      runningRef.current = false;
    }
  };

  const handlePayment = (paymentData) => {
    setCurrentPayment(paymentData);
    processPayment(paymentData);
  };

  const handleRetry = () => {
    if (!currentPayment || attemptCount >= 3 || runningRef.current) {
      return;
    }

    processPayment(currentPayment, true);
  };

  const handleNewPayment = () => {
    if (runningRef.current) return;

    clearTimeout(timeoutRef.current);
    controllerRef.current?.abort();

    setCurrentPayment(null);
    setSelectedTransaction(null);
    setMessage("");
    setResetKey((previous) => previous + 1);

    resetPayment();
  };

  return (
    <div className="app-container">
      <header className="navbar">
        <div className="brand">
          <div className="brand-icon">
            <CreditCard size={25} />
          </div>
          <span>
            DScribe<span className="brand-highlight">Pay</span>
          </span>
        </div>

        <div className="secure-label">
          <ShieldCheck size={18} />
          Secure Payment
        </div>
      </header>

      <main className="main-content">
        <section className="welcome-section">
          <p className="eyebrow">PAYMENT GATEWAY</p>
          <h1>Complete Your Payment</h1>
          <p>
            A simple and secure way to manage your payments.
          </p>
        </section>

        <PaymentForm
          key={resetKey}
          resetKey={resetKey}
          onSubmit={handlePayment}
          isProcessing={status === "Processing"}
        />

        <StatusScreen
          status={status}
          message={message}
          transactionId={currentPayment?.transactionId}
          attemptCount={attemptCount}
          onRetry={handleRetry}
          onNewPayment={handleNewPayment}
        />

        <TransactionHistory
          transactions={transactions}
          selectedTransaction={selectedTransaction}
          onSelect={setSelectedTransaction}
        />
      </main>

      <footer className="footer">
        <p>DScribe Pay © 2026 | Simulated Payment Gateway</p>
        <p>Demo application — No real payments are processed.</p>
      </footer>
    </div>
  );
}

export default App;
