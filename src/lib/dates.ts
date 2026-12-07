const dhakaDate = (offsetDays: number) =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Dhaka" }).format(
    new Date(Date.now() + offsetDays * 24 * 60 * 60 * 1000),
  );

export const todayInDhaka = () => dhakaDate(0);
export const tomorrowInDhaka = () => dhakaDate(1);