import type { Metadata } from "next";
import "../globals.css";
import psiLogo from "../../public/asset/img/pacific-logo.png";
import AddressLocation from "../components/address/address-location";
import SideContent from "./side-content/side-content";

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
    <div className="grid grid-cols-3 gap-4">
      <div className="col-span-3 md:col-span-2 ">{children}</div>
      <div className="col-span-3 md:col-span-1 bg-white rounded p-4">
        <SideContent />
      </div>
    </div>
  );
}
