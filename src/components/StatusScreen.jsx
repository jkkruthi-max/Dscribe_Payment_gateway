
import { useEffect, useRef } from "react";
import { CheckCircle, XCircle, Clock, LoaderCircle } from "lucide-react";

function StatusScreen({
  status,
  message,
  transactionId,
  attemptCount,
  onRetry,
  onNewPayment,
}) {
  const headingRef = useRef(null);

  useEffect(() => {
    if (status !== "Idle") {
      headingRef.current?.focus();
    }
  }, [status]);

  if (status === "Idle") return null;

  const statusConfig = {
    Processing: {
      icon: <LoaderCircle size={55} className="spin" />,
      title: "Processing Payment",
      description: "Please wait while we securely process your payment.",
    },
    Success: {
      icon: <CheckCircle size={55} color="#16a34a" />,
      title: "Payment Successful!",
      description: message || "Your payment has been completed.",
    },
    Failed: {
      icon: <XCircle size={55} color="#dc2626" />,
      title: "Payment Failed",
      description: message || "Your payment could not be completed.",
    },
    Timeout: {
      icon: <Clock size={55} color="#d97706" />,
      title: "Payment Timed Out",
      description: message || "The gateway did not respond in time.",
    },
  };

  const config = statusConfig[status];

  if (!config) return null;

  return (
    <div className="status-screen" role="status" aria-live="polite">
      <div className="status-icon">{config.icon}</div>

      <h2 ref={headingRef} tabIndex={-1}>
        {config.title}
      </h2>

      <p>{config.description}</p>

      {transactionId && (
        <p className="transaction-id">
          Transaction ID: {transactionId}
        </p>
      )}

      {status === "Processing" && (
        <p>Please do not close this page.</p>
      )}

      {(status === "Failed" || status === "Timeout") && (
        <>
          <p>Attempt {attemptCount} of 3</p>

          {attemptCount < 3 ? (
            <button onClick={onRetry} className="primary-btn">
              Retry Payment
            </button>
          ) : (
            <p className="final-failure">
              Maximum attempts reached. Please try a new payment.
            </p>
          )}

          <button onClick={onNewPayment} className="secondary-btn">
            New Payment
          </button>
        </>
      )}

      {status === "Success" && (
        <button onClick={onNewPayment} className="primary-btn">
          Make Another Payment
        </button>
      )}
    </div>
  );
}

export default StatusScreen;
