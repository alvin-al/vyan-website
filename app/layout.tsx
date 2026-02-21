import type { Metadata } from "next";
import { Montserrat, Tenor_Sans, Quicksand } from "next/font/google";
import "./globals.css";
import PageTransition from "@/components/PageTransition";
import GlobalLoader from "@/components/GlobalLoader";
import { LoadingProvider } from "@/lib/loading-context";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
  variable: "--font-montserrat",
});

const tenorSans = Tenor_Sans({
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
  variable: "--font-tenor-sans",
});

const quicksand = Quicksand({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-quicksand",
});

export const metadata: Metadata = {
  title: "Vyan Abimanyu - Tour Guide",
  description: "Tour Guide",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='en' className='scroll-smooth'>
      <body className={`${montserrat.variable} ${tenorSans.variable} ${quicksand.variable} font-montserrat antialiased`}>
        <LoadingProvider>
          <GlobalLoader />
          <PageTransition>{children}</PageTransition>
        </LoadingProvider>
      </body>
    </html>
  );
}
