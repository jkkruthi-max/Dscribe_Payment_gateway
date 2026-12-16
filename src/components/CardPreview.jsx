
import { CreditCard, Wifi } from "lucide-react";

function CardPreview({ cardNumber, cardName, expiry, cardType }) {
  const displayNumber =
    cardNumber || "•••• •••• •••• ••••";

  return (
    <div className="card-preview">
      <div className="card-top">
        <span className="card-brand">DScribe Pay</span>
        <Wifi size={30} />
      </div>

      <div className="card-chip">
        <CreditCard size={32} />
      </div>

      <div className="card-number">
        {displayNumber}
      </div>

      <div className="card-bottom">
        <div>
          <small>CARDHOLDER NAME</small>
          <p>{cardName || "YOUR NAME"}</p>
        </div>

        <div>
          <small>EXPIRES</small>
          <p>{expiry || "MM/YY"}</p>
        </div>

        <div className="card-type">
          {cardType || "CARD"}
        </div>
      </div>
    </div>
  );
}

export default CardPreview;
