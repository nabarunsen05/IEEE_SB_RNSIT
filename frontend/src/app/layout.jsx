import "./globals.css";
import { Inter, Space_Grotesk } from "next/font/google";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ScrollProgress from "../components/ScrollProgress";
import { Providers } from "./providers";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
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
      className={`${inter.variable} ${spaceGrotesk.variable}`}
    >
      <body className="relative min-h-screen bg-[#F0F9FF] text-[#10243A] antialiased selection:bg-[#00629B] selection:text-white flex flex-col justify-between">
        {/* =========================================================
            STATIC LIGHT-THEME BLUE BACKGROUND FLAIRS
            Keep the page atmosphere subtle without continuous motion.
        ========================================================= */}
        <div className="site-atmosphere fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
          {/* Flair 1: Light Blue Bloom (Top-Left) */}
          <div className="flair-blob -top-[10%] -left-[10%] h-[640px] w-[640px] bg-[radial-gradient(circle,rgba(56,189,248,0.45)_0%,rgba(2,132,199,0.3)_40%,transparent_72%)]" />

          {/* Flair 2: Soft Blue Bloom (Top-Right / Mid) */}
          <div className="flair-blob top-[15%] -right-[10%] h-[600px] w-[600px] bg-[radial-gradient(circle,rgba(41,169,224,0.34)_0%,rgba(0,98,155,0.2)_40%,transparent_72%)]" />

          {/* Flair 3: Deep Blue Bloom (Mid-Left) */}
          <div className="flair-blob top-[46%] -left-[8%] h-[560px] w-[560px] bg-[radial-gradient(circle,rgba(41,169,224,0.3)_0%,rgba(0,98,155,0.18)_40%,transparent_72%)]" />

          {/* Flair 4: Sky Blue Bloom (Mid-Right) */}
          <div className="flair-blob top-[66%] -right-[8%] h-[580px] w-[580px] bg-[radial-gradient(circle,rgba(14,165,233,0.36)_0%,rgba(56,189,248,0.24)_40%,transparent_72%)]" />

          {/* Flair 5: Pale Blue Bloom (Bottom-Center) */}
          <div className="flair-blob -bottom-[12%] left-[25%] h-[620px] w-[620px] bg-[radial-gradient(circle,rgba(56,189,248,0.3)_0%,rgba(41,169,224,0.18)_40%,transparent_72%)]" />

          {/* Subtle micro dot-matrix grid overlay */}
          <div className="absolute inset-0 bg-[radial-gradient(#00629B_1.2px,transparent_1.2px)] [background-size:32px_32px] opacity-[0.04]" />
        </div>

        <Providers>
          <ScrollProgress />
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
