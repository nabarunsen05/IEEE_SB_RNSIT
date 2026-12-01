import "./globals.css";
<<<<<<< HEAD
import { Plus_Jakarta_Sans, Space_Grotesk, JetBrains_Mono } from "next/font/google";
=======
import { Inter, Space_Grotesk } from "next/font/google";
>>>>>>> main
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import SiteBackground from "../components/SiteBackground";
import { Providers } from "./providers";

<<<<<<< HEAD
const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
=======
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
>>>>>>> main
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
<<<<<<< HEAD
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-mono",
=======
  variable: "--font-space-grotesk",
>>>>>>> main
  display: "swap",
});

export const metadata = {
  title: "IEEE Student Branch | RNSIT",
  description:
    "Official portal for IEEE Student Branch at RNS Institute of Technology, Bangalore",
  icons: {
    icon: "/favicon.png",
    apple: "/favicon.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
<<<<<<< HEAD
      className={`${plusJakarta.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
=======
      className={`${inter.variable} ${spaceGrotesk.variable}`}
>>>>>>> main
    >
      <body className="relative min-h-screen bg-[#F0F9FF] text-[#10243A] antialiased selection:bg-[#00629B] selection:text-white flex flex-col justify-between">
        <SiteBackground />

        <Providers>
          <Navbar />
          <main className="relative z-10 flex-1">
            {children}
          </main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
