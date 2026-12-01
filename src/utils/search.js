export const searchToQuery = (s) =>
  new URLSearchParams({
    from: s.from,
    to: s.to,
    date: s.date,
    pax: String(s.passengers),
    trip: s.tripType,
    ...(s.tripType === 'round' ? { ret: s.returnDate } : {}),
    purpose: s.purpose,
  }).toString();
