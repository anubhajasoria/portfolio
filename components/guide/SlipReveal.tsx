"use client";
import { useEffect } from "react";

// Shows each order slip once, when its section scrolls into view, by adding .in (the clip and its motion are in
// app/jaipur/guide.src.css). It watches the section, not the slip: the slip is clipped away until it shows,
// and a clipped box never counts as on screen. Copied from the script in docs/guide-where-locals-eat.html.
export default function SlipReveal() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.querySelector(".chit-w")?.classList.add("in");
        io.unobserve(e.target);
      }),
      { rootMargin: "0px 0px -18% 0px" },
    );
    document.querySelectorAll(".gd .place").forEach((c) => { if (c.querySelector(".chit-w")) io.observe(c); });
    return () => io.disconnect();
  }, []);
  return null;
}
