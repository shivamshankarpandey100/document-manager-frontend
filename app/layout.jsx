import Navbar from "@/components/Navbar";
import "./globals.css";

export const metadata = {
  title: "Document Manager",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main className="p-0">{children}</main>
      </body>
    </html>
  );
}
