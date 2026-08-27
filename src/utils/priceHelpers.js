// Formats a numeric BDT amount for display, e.g. 132000 -> "৳132,000".
export const formatBDT = (amount) => `৳${amount.toLocaleString("en-US")}`;

// Simple flat "you save" figure used on featured tour cards.
export const getDiscount = (price) => Math.floor(price * 0.08);
