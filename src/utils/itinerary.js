// Builds a day-by-day itinerary from a tour's own highlights and duration —
// no invented facts, just organizing data the tour already has into a
// familiar "Day 1 / Day 2 / ..." structure real tour operators use.
export function buildItinerary(tour) {
  const match = tour.days.match(/(\d+)\s*Days?/i);
  const totalDays = match ? parseInt(match[1], 10) : tour.highlights.length + 2;

  if (totalDays <= 1) {
    return [
      {
        day: 1,
        title: "Arrival & Departure",
        items: tour.highlights,
      },
    ];
  }

  const middleDaysCount = Math.max(totalDays - 2, 1);
  const buckets = Array.from({ length: middleDaysCount }, () => []);
  // Spread highlights evenly across the middle days instead of clustering
  // them at the front — avoids several consecutive "Free Day" placeholders
  // piling up at the end on longer tours with fewer highlights.
  tour.highlights.forEach((item, i) => {
    const bucketIndex = Math.floor((i * middleDaysCount) / tour.highlights.length);
    buckets[Math.min(bucketIndex, middleDaysCount - 1)].push(item);
  });

  const itinerary = [
    {
      day: 1,
      title: "Arrival",
      items: [`Arrive in ${tour.country} and transfer to your hotel. Rest of the day at leisure.`],
    },
  ];

  buckets.forEach((items, i) => {
    itinerary.push({
      day: i + 2,
      title: items.length ? "Sightseeing & Activities" : "Free Day",
      items: items.length ? items : [`Free time to explore ${tour.country} at your own pace.`],
    });
  });

  itinerary.push({
    day: totalDays,
    title: "Departure",
    items: ["Check out and transfer to the airport for your flight home."],
  });

  return itinerary;
}
