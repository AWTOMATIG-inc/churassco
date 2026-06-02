import GTMPageView from "@/components/GTMPageView";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import HeaderContextProvider from "@/context/HeaderContextProvider";
import { GoogleTagManager } from "@next/third-parties/google";
import "swiper/css";
import "./fonts.css";
import "./globals.css";

export const metadata = {
  title: "Churassco Restaurant",
  description: "Churassco is a well-known famous restaurant in Bangladesh",
  icons: {
    icon: "/favicon.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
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
