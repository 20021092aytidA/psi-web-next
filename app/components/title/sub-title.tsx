import React from "react";

export default function SubTitle({ subTitle }: { subTitle: string }) {
  return (
    <div className="text-base font-semibold text-white px-2 py-1 rounded bg-red-700">
      {subTitle}
    </div>
  );
}
