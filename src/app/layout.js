
import "./globals.css";

export const metadata = {
  title: "Help Center Module",
  description: "Help Center Module",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
