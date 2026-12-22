"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { useReportWebVitals } from "next/web-vitals";
import { track } from "@/lib/metrics";


const report: Parameters<typeof useReportWebVitals>[0] = ({ name, value, rating }) => {
  if (["LCP", "INP", "CLS"].includes(name)) track("web_vital", { name, value, rating });
};

export default function Metrics({ resume, project, role, general, trip }: { trip: string; resume: string; project: string; role: string; general: string }) {
  const path = usePathname();
  useReportWebVitals(report);
  useEffect(() => {
    if (!document.querySelector('link[rel="canonical"]')) return;
    track("portfolio_view", { path });
  }, [path]);
  useEffect(() => {
    function click(e: MouseEvent) {
      const href = e.target instanceof Element ? e.target.closest("a")?.getAttribute("href") : null;
      if (href === resume) track("resume_click");
      if (href === "/hire" || href?.startsWith("/hire#")) track("hire_click");
      if (href === trip) track("email_click", { intent: "itinerary" });
      if (href === project || href === role || href === general) {
        track("email_click", { intent: href === project ? "project" : href === role ? "role" : "general" });
      }
    }
    document.addEventListener("click", click);
    return () => document.removeEventListener("click", click);
  }, [resume, project, role, general, trip]);
  return null;
}
