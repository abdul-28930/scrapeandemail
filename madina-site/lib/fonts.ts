import { Cormorant_Garamond, Inter } from "next/font/google";

export const serif = Cormorant_Garamond({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--serif", display: "swap" });
export const sans = Inter({ subsets: ["latin"], variable: "--sans", display: "swap" });
// Tamil and Urdu fonts are self-hosted via @fontsource (imported in app/ta and app/ur layouts).
