import type { Metadata } from "next";
import "./globals.css";
import NavbarMain from "./components/navbar/navbar-main";
import FooterMain from "./components/footer/footer-main";
import psiLogo from "../public/asset/img/pacific-logo.png";

export const metadata: Metadata = {
  title: "Pacific Sekurtias Indonesia",
  description: "",
  icons: psiLogo.src,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="text-sm">
        <NavbarMain />
        <div className="min-h-screen bg-gray-200 text-black p-4">
          {children}
        </div>
        <FooterMain />
      </body>
    </html>
  );
}
