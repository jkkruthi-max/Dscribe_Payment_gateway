
import { History, ReceiptText } from "lucide-react";
import { formatCurrency } from "../utils/formatters";

function TransactionHistory({ transactions, onSelect, selectedTransaction }) {
  return (
    <div className="history-container">
      <div className="history-heading">
        <History size={22} />
        <h2>Transaction History</h2>
      </div>

      {transactions.length === 0 ? (
        <div className="empty-history">
          <ReceiptText size={40} />
          <p>No transactions yet</p>
          <small>Your payment history will appear here.</small>
        </div>
      ) : (
        <div className="history-list">
          {transactions.map((transaction) => (
            <button
              key={transaction.id}
              className={`history-item ${
                selectedTransaction?.id === transaction.id
                  ? "selected"
                  : ""
              }`}
              onClick={() => onSelect(transaction)}
              type="button"
            >
              <div className="history-info">
                <strong>{transaction.id}</strong>
                <small>
                  {new Date(transaction.timestamp).toLocaleString()}
                </small>
              </div>

              <div className="history-amount">
                <strong>
                  {formatCurrency(transaction.amount, transaction.currency)}
                </strong>
                <span className={`status-badge ${transaction.status.toLowerCase()}`}>
                  {transaction.status}
                </span>
              </div>
            </button>
          ))}
        </div>
      )}

      {selectedTransaction && (
        <div className="transaction-details">
          <h3>Transaction Details</h3>
          <p><strong>ID:</strong> {selectedTransaction.id}</p>
          <p><strong>Amount:</strong> {formatCurrency(
            selectedTransaction.amount,
            selectedTransaction.currency
          )}</p>
          <p><strong>Status:</strong> {selectedTransaction.status}</p>
          <p><strong>Date:</strong> {new Date(
            selectedTransaction.timestamp
          ).toLocaleString()}</p>
          <p><strong>Attempts:</strong> {selectedTransaction.attemptCount}</p>
        </div>
      )}
    </div>
  );
}

export default TransactionHistory;
