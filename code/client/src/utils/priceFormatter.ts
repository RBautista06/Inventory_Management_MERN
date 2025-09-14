// this part is for diplaying the price
export const formatPrice = (value: string): string => {
  const rawValue = value.replace(/,/g, ""); // remove comma
  if (!/^\d*$/.test(rawValue)) return value; // only allow numbers
  return rawValue ? Number(rawValue).toLocaleString("en-US") : "";
};

// this is for saving it to DB
export const parsePrice = (value: string): number => {
  return Number(value.replace(/,/g, "")) || 0;
};
