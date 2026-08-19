export const CURRENCIES = {
  USD: { symbol: '$', rate: 1.0, name: 'USD / US Dollar' },
  EUR: { symbol: '€', rate: 0.92, name: 'EUR / Euro' },
  GBP: { symbol: '£', rate: 0.79, name: 'GBP / British Pound' },
  JPY: { symbol: '¥', rate: 155.0, name: 'JPY / Japanese Yen' },
};

export const formatPrice = (amountInUSD, currencyCode = 'USD') => {
  const curr = CURRENCIES[currencyCode] || CURRENCIES.USD;
  const converted = amountInUSD * curr.rate;
  
  if (currencyCode === 'JPY') {
    return `${curr.symbol}${Math.round(converted).toLocaleString()}`;
  }
  return `${curr.symbol}${converted.toFixed(2)}`;
};
