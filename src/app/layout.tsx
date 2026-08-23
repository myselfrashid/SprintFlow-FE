import "./globals.css";

import type { Metadata } from "next";
import { DM_Sans, Lato } from "next/font/google";

import StoreProvider from "@/src/store/provider";

const lato = Lato({
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  display: "swap",
  variable: "--font-lato-source",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-dm-sans-source",
});

export const metadata: Metadata = {
  title: {
    default: "SprintFlow",
    template: "%s | SprintFlow",
  },
  description: "A lightweight project-management workspace for focused teams.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${lato.variable} ${dmSans.variable} h-full font-lato antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <StoreProvider>{children}</StoreProvider>
      </body>
    </html>
  );
}
