import GTMPageView from "@/components/GTMPageView";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import HeaderContextProvider from "@/context/HeaderContextProvider";
import { GoogleTagManager } from "@next/third-parties/google";
import localFont from "next/font/local";
import { Island_Moments } from "next/font/google";
import { constructMetadata } from "@/lib/metadata";
import "swiper/css";
import "./globals.css";

const bernier = localFont({
  src: [
    {
      path: "../../public/fonts/bernier/BERNIER_Regular.woff2",
      weight: "400",
      style: "normal",
    },
  ],
  variable: "--font-bernier",
  display: "swap",
});

const helvetica = localFont({
  src: [
    {
      path: "../../public/fonts/HelveticaNowText/HelveticaNowText-LightItalic.woff2",
      weight: "300",
      style: "italic",
    },
    {
      path: "../../public/fonts/HelveticaNowText/HelveticaNowText-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/HelveticaNowText/HelveticaNowText-Medium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../public/fonts/HelveticaNowText/HelveticaNowText-Bold.woff2",
      weight: "600",
      style: "normal",
    },
  ],
  variable: "--font-helvetica",
  display: "swap",
});

const monthoers = localFont({
  src: [
    {
      path: "../../public/fonts/monthoers/Monthoers.woff2",
      weight: "400",
      style: "normal",
    },
  ],
  variable: "--font-monthoers",
  display: "swap",
});

const island = Island_Moments({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-island",
  display: "swap",
});

export const metadata = constructMetadata({
  title: "Churrasco Restaurant | Authentic Brazilian Flame-Grilled Barbecue",
  description: "Experience the rich flavor of authentic Brazilian flame-grilled barbecue at Churrasco in Khilgaon, Dhaka. Succulent meats carved at your table with premium sides.",
  path: "",
});

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${bernier.variable} ${helvetica.variable} ${monthoers.variable} ${island.variable}`}>
      <GoogleTagManager gtmId={process.env.NEXT_PUBLIC_GTM_ID} />
      <body className={`bg-brown font-helvetica text-white antialiased`}>
        <HeaderContextProvider>
          <GTMPageView />
          <Header />
          {children}
          <Footer />
        </HeaderContextProvider>
      </body>
    </html>
  );
}
