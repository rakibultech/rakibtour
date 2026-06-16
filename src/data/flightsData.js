export const flightsData = {
  "DAC→DXB": [
    {
      id: 1,
      airline: "Emirates",
      flightNo: "EK 585",
      departure: "10:30 AM",
      arrival: "1:00 PM",
      duration: "4h 30m",
      price: 299,
      stops: "Non-stop",
    },
    {
      id: 2,
      airline: "FlyDubai",
      flightNo: "FZ 502",
      departure: "2:15 PM",
      arrival: "4:45 PM",
      duration: "4h 30m",
      price: 249,
      stops: "Non-stop",
    },
  ],
  "DAC→JFK": [
    {
      id: 3,
      airline: "Qatar Airways",
      flightNo: "QR 639",
      departure: "8:00 PM",
      arrival: "8:00 AM",
      duration: "18h",
      price: 899,
      stops: "1 stop (DOH)",
    },
  ],
  "DAC→LHR": [
    {
      id: 4,
      airline: "British Airways",
      flightNo: "BA 146",
      departure: "9:00 AM",
      arrival: "2:30 PM",
      duration: "11h 30m",
      price: 749,
      stops: "Non-stop",
    },
    {
      id: 5,
      airline: "Biman Bangladesh",
      flightNo: "BG 205",
      departure: "11:00 PM",
      arrival: "5:00 AM",
      duration: "12h",
      price: 649,
      stops: "Non-stop",
    },
  ],
  "DAC→KUL": [
    {
      id: 6,
      airline: "Malaysia Airlines",
      flightNo: "MH 197",
      departure: "11:55 PM",
      arrival: "6:00 AM",
      duration: "4h 5m",
      price: 299,
      stops: "Non-stop",
    },
    {
      id: 7,
      airline: "AirAsia",
      flightNo: "AK 74",
      departure: "8:25 AM",
      arrival: "2:30 PM",
      duration: "4h 5m",
      price: 199,
      stops: "Non-stop",
    },
  ],
  // ADD MORE ROUTES HERE:
  "DAC→BKK": [
    {
      id: 8,
      airline: "Thai Airways",
      flightNo: "TG 322",
      departure: "11:00 PM",
      arrival: "6:00 AM",
      duration: "3h",
      price: 249,
      stops: "Non-stop",
    },
  ],
  "DAC→SIN": [
    {
      id: 9,
      airline: "Singapore Airlines",
      flightNo: "SQ 447",
      departure: "12:30 AM",
      arrival: "7:00 AM",
      duration: "4h 30m",
      price: 399,
      stops: "Non-stop",
    },
  ],
  "DAC→MLE": [
    {
      id: 10,
      airline: "US-Bangla",
      flightNo: "BS 203",
      departure: "9:00 AM",
      arrival: "11:30 AM",
      duration: "3h 30m",
      price: 349,
      stops: "Non-stop",
    },
  ],
  "DAC→IST": [
    {
      id: 11,
      airline: "Turkish Airlines",
      flightNo: "TK 713",
      departure: "6:45 AM",
      arrival: "1:15 PM",
      duration: "7h 30m",
      price: 549,
      stops: "Non-stop",
    },
  ],
};

export const getFlights = (from, to) => {
  // Convert to uppercase and handle spaces
  const fromCode = from.toUpperCase().trim();
  const toCode = to.toUpperCase().trim();
  const route = `${fromCode}→${toCode}`;

  console.log("Searching for route:", route); // Helps debug
  console.log("Available routes:", Object.keys(flightsData));

  return flightsData[route] || [];
};
