
import type { Metadata } from "next";
import "./global.css";

export const metadata: Metadata = {
  title: "Ozotec EV | One ERP",
  description: "Ozotec EV ERP prototype with searchable help centre and guided assistance"
};

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
