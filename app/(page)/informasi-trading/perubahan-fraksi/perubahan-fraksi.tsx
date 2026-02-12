import React from "react";
import FraksiLama from "./fraksi-lama";
import FraksiBaru from "./fraksi-baru";
import MainTitle from "@/app/components/title/main-title";

export default function PerubahanFraksi() {
  return (
    <div className="space-y-2">
      <MainTitle mainTitle="Perubahan Fraksi Harga" />
      <div className="bg-white rounded p-4 space-y-4">
        <div className="font-semibold">
          Berdasarkan Surat Keputusan Direksi PT Bursa Efek Indonesia No.
          Kep-00023/BEI/04-2016 tentang perubahan fraksi harga yang diberlakukan
          mulai tanggal 2 Mei 2016.
        </div>
        <hr />
        <div className="grid grid-cols-2 gap-4">
          <div className="col-span-2 md:col-span-1">
            <FraksiLama />
          </div>
          <div className="col-span-2 md:col-span-1">
            <FraksiBaru />
          </div>
        </div>
        <div className="font-semibold text-end">
          Surat Keputusan No. Kep-00023/BEI/04-2016 bisa diunduh{" "}
          <a
            className="text-red-700 hover:underline"
            href="https://www.dropbox.com/s/of2sbdqnhzcmslm/S-02774-BEI.PPG-04-2016.pdf?dl=1"
            target="_blank"
          >
            di sini.
          </a>
        </div>
      </div>
    </div>
  );
}
