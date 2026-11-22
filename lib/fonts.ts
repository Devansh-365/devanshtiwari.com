import {
  Geist as FontSans,
  Geist_Mono as FontMono,
  Instrument_Serif as FontSerif,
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
