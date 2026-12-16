
export const mockGateway = (paymentPayload, signal) => {
  return new Promise((resolve, reject) => {
    if (signal.aborted) {
      reject(new DOMException("Payment cancelled", "AbortError"));
      return;
    }

    const random = Math.random();

    let delay;
    let outcome;

    if (random < 0.60) {
      delay = 2000;
      outcome = {
        status: "Success",
        message: "Payment completed successfully!",
      };
    } else if (random < 0.85) {
      delay = 2000;
      outcome = {
        status: "Failed",
        message: "Insufficient funds. Please try another card.",
      };
    } else {
      delay = 8000;
      outcome = {
        status: "Timeout",
        message: "Gateway response delayed.",
      };
    }

    const timer = setTimeout(() => {
      signal.removeEventListener("abort", handleAbort);
      resolve({
        ...outcome,
        transactionId: paymentPayload.transactionId,
      });
    }, delay);

    const handleAbort = () => {
      clearTimeout(timer);
      signal.removeEventListener("abort", handleAbort);

      reject(
        new DOMException("Payment request timed out", "AbortError")
      );
    };

    signal.addEventListener("abort", handleAbort, { once: true });
  });
};
