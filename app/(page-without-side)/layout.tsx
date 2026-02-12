import type { Metadata } from "next";
import "../globals.css";
import psiLogo from "../../public/asset/img/pacific-logo.png";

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
  return <div>{children}</div>;
}
