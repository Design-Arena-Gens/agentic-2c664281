import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LuxRide - Premium Luxury Transportation",
  description: "Book luxury rides with advance reservation",
  viewport: "width=device-width, initial-scale=1, maximum-scale=1, user-scalable=0",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-black text-white">
        {children}
      </body>
    </html>
  );
}
