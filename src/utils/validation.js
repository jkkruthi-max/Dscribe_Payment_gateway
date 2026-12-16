
export const getCardType = (cardNumber) => {
  const number = cardNumber.replace(/\D/g, "");

  if (/^4/.test(number)) return "Visa";

  if (/^(5[1-5]|2(2[2-9]|[3-6]\d|7[01]|720))/.test(number)) {
    return "Mastercard";
  }

  if (/^3[47]/.test(number)) return "Amex";

  return "Unknown";
};

export const validateName = (name) => {
  if (!name.trim()) return "Cardholder name is required";
  if (name.trim().length < 3) return "Enter a valid name";
  if (!/^[a-zA-Z\s.'-]+$/.test(name)) {
    return "Only letters are allowed";
  }
  return "";
};

export const validateCardNumber = (cardNumber) => {
  const number = cardNumber.replace(/\D/g, "");
  const cardType = getCardType(number);

  if (!number) return "Card number is required";

  if (cardType === "Unknown") {
    return "Enter a valid Visa, Mastercard or Amex card";
  }

  const expectedLength = cardType === "Amex" ? 15 : 16;

  if (number.length !== expectedLength) {
    return `Card number must contain ${expectedLength} digits`;
  }

  // Luhn validation
  let sum = 0;
  let doubleDigit = false;

  for (let i = number.length - 1; i >= 0; i--) {
    let digit = Number(number[i]);

    if (doubleDigit) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }

    sum += digit;
    doubleDigit = !doubleDigit;
  }

  if (sum % 10 !== 0) return "Invalid card number";

  return "";
};

export const validateExpiry = (expiry) => {
  if (!expiry.trim()) return "Expiry date is required";

  if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(expiry)) {
    return "Enter expiry in MM/YY format";
  }

  const [month, year] = expiry.split("/").map(Number);
  const fullYear = 2000 + year;
  const now = new Date();

  if (
    fullYear < now.getFullYear() ||
    (fullYear === now.getFullYear() && month < now.getMonth() + 1)
  ) {
    return "Card has expired";
  }

  return "";
};

export const validateCVV = (cvv, cardType) => {
  if (!cvv) return "CVV is required";

  const expectedLength = cardType === "Amex" ? 4 : 3;

  if (!new RegExp(`^\\d{${expectedLength}}$`).test(cvv)) {
    return `CVV must contain ${expectedLength} digits`;
  }

  return "";
};

export const validateAmount = (amount) => {
  if (!amount.trim()) return "Amount is required";

  const value = Number(amount);

  if (!Number.isFinite(value) || value <= 0) {
    return "Enter a valid amount greater than zero";
  }

  if (!/^\d+(\.\d{1,2})?$/.test(amount)) {
    return "Enter a maximum of 2 decimal places";
  }

  return "";
};
