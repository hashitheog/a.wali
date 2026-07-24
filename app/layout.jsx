"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import "../public/assets/css/vendor.css";
import "../public/assets/sass/style.scss";
import { ParallaxProvider } from "react-scroll-parallax";
import ScrollTop from "@/components/common/ScrollTop";
import "rc-slider/assets/index.css";
import { Unbounded, Poppins } from "next/font/google";
import ScrollTopBehaviour from "@/components/common/ScrollTopBehavier";
import Context from "@/context/Context";
import WhatsAppChatbot from "@/components/common/WhatsAppChatbot";
const unbounded = Unbounded({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--title-font",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--body-font",
});

export default function RootLayout({ children }) {
  const path = usePathname();

  useEffect(() => {
    import("bootstrap/dist/js/bootstrap.esm").then(() => {});

    const WOW = require("@/utils/wow");
    const wow = new WOW.default({
      live: false,
      mobile: false,
    });
    wow.init();
  }, [path]);

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="shortcut icon" href="/favicon.svg" />
        <link rel="apple-touch-icon" href="/favicon.svg" />
      </head>
      <body className={`body ${poppins.variable} ${unbounded.variable}`} suppressHydrationWarning>
        <Context>
          <ParallaxProvider>{children}</ParallaxProvider>
          <ScrollTop />
          <ScrollTopBehaviour />
          <WhatsAppChatbot />
        </Context>
      </body>
    </html>
  );
}
