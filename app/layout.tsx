import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Solutions for Freight Brokers | DAT",
  description:
    "DAT solutions for freight brokers: load board, rate analytics and carrier tools to grow your brokerage.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="antialiased">
      <body>{children}</body>
    </html>
  );
}
