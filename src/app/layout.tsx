import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Decilog",
  description: "A Next.js application scaffold.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
