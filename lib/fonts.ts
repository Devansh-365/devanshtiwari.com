import {
  Geist as FontSans,
  Geist_Mono as FontMono,
  Instrument_Serif as FontSerif,
  Caveat as FontHand,
} from "next/font/google"

export const fontSans = FontSans({
  subsets: ["latin"],
  variable: "--font-sans",
})

export const fontMono = FontMono({
  subsets: ["latin"],
  variable: "--font-mono",
})

// Display face for the name, section titles, big numbers and quotes.
// Instrument Serif only ships weight 400, so never pair it with font-semibold.
export const fontSerif = FontSerif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
})

// Handwritten notes in the page margins (homepage). Decorative only.
export const fontHand = FontHand({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-hand",
})
