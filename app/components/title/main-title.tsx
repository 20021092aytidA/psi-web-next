import React from "react";

export default function MainTitle({ mainTitle }: { mainTitle: string }) {
  return (
    <div className="text-base font-semibold text-white px-2 py-1  bg-red-700">
      {mainTitle}
    </div>
  );
}
