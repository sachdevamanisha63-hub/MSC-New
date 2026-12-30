import { Fraunces, Jost } from "next/font/google";

// one heading font for every home page section
export const homeHeadingFont = Fraunces({ subsets: ["latin"], style: ["normal", "italic"] });

export const homeBadgeFont = Jost({ subsets: ["latin"], weight: ["500"], display: "swap" });
