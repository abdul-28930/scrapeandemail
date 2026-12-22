import { Cormorant_Garamond, Inter, Noto_Sans_Tamil, Noto_Naskh_Arabic } from "next/font/google";

export const serif = Cormorant_Garamond({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--serif", display: "swap" });
export const sans = Inter({ subsets: ["latin"], variable: "--sans", display: "swap" });
export const tamil = Noto_Sans_Tamil({ subsets: ["tamil"], weight: ["400", "500", "600"], variable: "--tamil", display: "swap" });
export const urdu = Noto_Naskh_Arabic({ subsets: ["arabic"], weight: ["400", "500", "600"], variable: "--urdu", display: "swap" });
