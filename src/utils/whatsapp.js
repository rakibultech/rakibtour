export const openWhatsApp = () => {
  const phone = "8801634749678";
  const message = "Hello RakibTour! I want to book a tour.";
  window.open(
    `https://wa.me/${phone}?text=${encodeURIComponent(message)}`,
    "_blank",
    "noopener,noreferrer",
  );
};
