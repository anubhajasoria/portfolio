// Her call hours, 9 am to 9 pm India time, in other cities' clocks. India has no daylight saving, so those two
// moments are 03:30 and 15:30 UTC all year. Each city's time comes from the browser's own time zone data for
// that day, so every clock change is followed with nothing typed by hand.
// The /hire page runs this on the server (rebuilt daily) and again in the browser on load.

export const CITIES = [
  { name: "London", tz: "Europe/London" },
  { name: "Berlin", tz: "Europe/Berlin" },
  { name: "Dubai", tz: "Asia/Dubai" },
  { name: "Singapore", tz: "Asia/Singapore" },
  { name: "Sydney", tz: "Australia/Sydney" },
  { name: "Toronto", tz: "America/Toronto" },
  { name: "New York", tz: "America/New_York" },
] as const;

// 9 am and 9 pm in India on the given day
export function callWindow(day: Date) {
  const at = (h: number) => new Date(Date.UTC(day.getUTCFullYear(), day.getUTCMonth(), day.getUTCDate(), h, 30));
  return { start: at(3), end: at(15) };
}

// "3:30 pm". With no time zone, the visitor's own clock.
export function clock(d: Date, timeZone?: string) {
  return new Intl.DateTimeFormat("en-US", { timeZone, hour: "numeric", minute: "2-digit", hour12: true })
    .format(d).replace(/\s/g, " ").toLowerCase(); // "3:30 PM" comes with a narrow space before PM
}

// Minutes after midnight on that city's clock
function minutes(d: Date, timeZone: string) {
  const parts = new Intl.DateTimeFormat("en-GB", { timeZone, hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(d);
  const n = (type: string) => Number(parts.find((p) => p.type === type)!.value);
  return n("hour") * 60 + n("minute");
}

// What one city's row says. If the window starts before 7 am, or on the evening before, only the end matters:
// "until 3:30 pm". If it ends after midnight, only the start: "from 2:30 pm". Otherwise both.
export function cityHours(tz: string, day: Date) {
  const { start, end } = callWindow(day);
  const s = minutes(start, tz), e = minutes(end, tz);
  if (s < 7 * 60 || s >= 20 * 60) return `until ${clock(end, tz)}`;
  if (e < s) return `from ${clock(start, tz)}`;
  return `${clock(start, tz)} to ${clock(end, tz)}`;
}
