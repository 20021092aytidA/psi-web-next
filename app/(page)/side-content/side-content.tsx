import React from "react";
import News from "./news";
import GlobalInfo from "./global-info";
import AddressLocation from "@/app/components/address/address-location";

export default function SideContent() {
  return (
    <div className="h-full grid grid-cols-3 gap-4">
      <div className="col-span-1 sm:col-span-3">
        <News />
      </div>
      <div className="col-span-1 sm:col-span-3">
        <GlobalInfo />
      </div>
      <div className="col-span-1 sm:col-span-3">
        <AddressLocation />
      </div>
    </div>
  );
}
