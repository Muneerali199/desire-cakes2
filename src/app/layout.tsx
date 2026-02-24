import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Desire Cakes | Custom Bakery",
  description: "Sweetening Your Best Moments - Custom cakes crafted with love",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
