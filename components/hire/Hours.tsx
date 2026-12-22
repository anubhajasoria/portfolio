"use client";

import { useEffect, useState } from "react";
import { CITIES, callWindow, cityHours, clock } from "@/lib/hours";

// The city list. The server writes it for the day the page was built (day), so it reads right with scripts off;
// on load it is worked out again for today, in case a clock changed since.
export function CityHours({ day }: { day: string }) {
  const [today, setToday] = useState(day);
  useEffect(() => setToday(new Date().toISOString()), []);
  return (
    <dl className="zones">
      {CITIES.map((c) => (
        <div key={c.tz}><dt>{c.name}</dt><dd>{cityHours(c.tz, new Date(today))}</dd></div>
      ))}
    </dl>
  );
}

// "Where you are, that is 3:30 am to 3:30 pm." in the visitor's own clock. Only the browser knows it, so the server
// writes nothing, and a visitor already on India time gets nothing.
export function YourHours() {
  const [line, setLine] = useState("");
  useEffect(() => {
    const now = new Date();
    if (now.getTimezoneOffset() === -330) return; // India time
    const { start, end } = callWindow(now);
    const overnight = start.getDate() !== end.getDate();
    const prior = start.getDate() !== start.getUTCDate();
    const days = prior ? "Sunday to Friday" : "Monday to Saturday";
    setLine(`Your time (${Intl.DateTimeFormat().resolvedOptions().timeZone}), ${days}: ${clock(start)} to ${clock(end)}${overnight ? " the next day" : ""}.`);
  }, []);
  return <p className="you">{line}</p>;
}
