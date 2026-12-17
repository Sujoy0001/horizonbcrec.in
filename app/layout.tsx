import type { Metadata } from "next";
import { Baloo_2, Geist_Mono, Momo_Signature, Black_Ops_One, Bitcount_Grid_Double } from "next/font/google";
import "./globals.css";
import Footer from "@/app/components/Footer";
import Header from "@/app/components/Header";

const geistBaloo = Baloo_2({
  variable: "--font-baloo",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const geistMomo = Momo_Signature({
  variable: "--font-geist-momo",
  subsets: ["latin"],
  weight: "400",
});

const blackOps = Black_Ops_One({
  variable: "--font-black-ops",
  subsets: ["latin"],
  weight: "400",
});

const bitcount = Bitcount_Grid_Double({
  variable: "--font-bitcount",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.horizonbcrec.in"),

  title: "HORIZON 2027 | BCREC Tech Fest",
  description: "Get ready for HORIZON 2027, the annual technical fest of Dr. B. C. Roy Engineering College, Durgapur. Explore exciting technical events, competitions, innovation, creativity and technology on 25–26 February 2027.",

  applicationName: "HORIZON 2027",

  keywords: [
    "HORIZON 2027",
    "BCREC Tech Fest",
    "BCREC Durgapur",
    "Dr B C Roy Engineering College",
    "Technical Fest 2027",
    "College Fest Durgapur",
    "Engineering College Fest",
    "Tech Events",
    "Coding Competition",
    "Hackathon 2027",
    "Durgapur Events",
    "West Bengal College Fest",
  ],

  authors: [
    {
      name: "HORIZON 2027 Organizing Team",
    },
  ],

  creator: "HORIZON 2027",
  publisher: " Mayank Manohar & Sujoy Garai",

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistBaloo.variable} ${geistMono.variable} ${geistMomo.variable} ${blackOps.variable} ${bitcount.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Header />
        {children}
          <Footer />
      </body>
    </html>
  );
}
