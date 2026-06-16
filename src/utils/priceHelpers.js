// Map tour names to BDT prices
export const getTourPriceBDT = (tourName) => {
  const mapping = {
    "Maldives Paradise": 89999,
    "Dubai Luxury Tour": 74999,
    "Turkish Delight": 84999,
    "Egypt Ancient Wonders": 99999,
    "Incredible India": 39999,
    "Pakistan Northern Explorer": 44999,
    "China Grand Tour": 109999,
    "Amazing Thailand": 49999,
    "Cox's Bazar Sea Beach": 12999,
  };
  return mapping[tourName] || 59999;
};

export const getDiscount = (price) => Math.floor(price * 0.08);
