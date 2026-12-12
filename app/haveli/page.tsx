import type { Metadata } from "next";
import HaveliView from "@/components/haveli/HaveliView";
import "./haveli.css";

export const metadata: Metadata = {
  title: "Haveli",
};

export default function HaveliPage() {
  return <HaveliView />;
}
