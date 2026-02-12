import MainTitle from "@/app/components/title/main-title";
import React from "react";

export default function ProfilKomisaris() {
  return (
    <div className="space-y-2">
      <MainTitle mainTitle="Profil Komisaris" />
      <div className="grid grid-cols-2 gap-2">
        <div className="col-span-2 lg:col-span-1 bg-white rounded p-4 space-y-2">
          <div className="flex justify-between items-center">
            <div className="text-base font-semibold">Wiyana</div>
            <div className="underline">Komisaris Utama</div>
          </div>
          <div className="bg-gray-100 p-2 rounded">
            Warga Negara Indonesia, bergelar{" "}
            <span className="font-semibold">Sarjana Ekonomi</span>. beliau
            menjabat sebagai Komisaris Utama di PT Pacific Sekuritas Indonesia
            sejak 2005 hingga sekarang.
          </div>
        </div>
        <div className="col-span-2 lg:col-span-1 bg-white rounded p-4 space-y-2">
          <div className="flex justify-between items-center">
            <div className="text-base font-semibold">Indra Aulia Munir</div>
            <div className="underline">Komisaris</div>
          </div>
          <div className="bg-gray-100 p-2 rounded">
            Warga negara Indonesia, bergelar{" "}
            <span className="font-semibold">Insinyur</span> dan{" "}
            <span className="font-semibold">
              Master of Business Administration
            </span>
            . beliau menjabat sebagai komisaris di PT Pacific Sekuritas
            Indonesia sejak 2023 hingga sekarang.
          </div>
        </div>
      </div>
    </div>
  );
}
