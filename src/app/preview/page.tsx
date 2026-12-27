import type { Metadata } from "next";
import { Bodoni_Moda, Instrument_Sans } from "next/font/google";
import TheLine from "./TheLine";
import "./preview.css";

const display = Bodoni_Moda({ variable: "--lp-display", subsets: ["latin"], style: ["normal", "italic"], display: "swap" });
const text = Instrument_Sans({ variable: "--lp-text", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = { title: "Preview: The Line", robots: { index: false } };

export default function Preview() {
  return (
    <div className={`${display.variable} ${text.variable}`}>
      <TheLine />
    </div>
  );
}
