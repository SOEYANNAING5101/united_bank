const SG = "Asia/Singapore";
export const sgMonth = (d = new Date()) =>
  new Date(d).toLocaleDateString("en-CA", { timeZone: SG }).slice(0, 7);
export const sgDay = (d = new Date()) =>
  new Date(d).toLocaleDateString("en-CA", { timeZone: SG });
export const sgTime = (ts) =>
  new Date(ts).toLocaleDateString("en-SG", {
    hour: "numeric",
    minute: "2-digit",
    timeZone: SG,
  });

export const shiftMonth = (month, n) => {
  const [y, m] = month.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1 + n, 1)).toISOString().slice(0, 7);
};

export const monthLabel = (month) => {
  const [y, m] = month.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, 1)).toLocaleDateString("en-SG", {
    year: "numeric",
    month: "long",
    timeZone: "UTC",
  });
};

export const shortDay = (date) => {
  const [y, m, d] = date.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("en-SG", {
    month: "short",
    day: "numeric",
  });
};

export const dayHeading = (date) => {
  const [y, m, d] = date.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("en-SG", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });
};
