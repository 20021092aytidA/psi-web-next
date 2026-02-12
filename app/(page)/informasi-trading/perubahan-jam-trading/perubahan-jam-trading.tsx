import React from "react";
import JamReguler from "./jam-reguler";
import JamTunai from "./jam-tunai";
import JamNego from "./jam-nego";
import JamRegulerPraPasca from "./jam-reguler-pra-pasca";
import MainTitle from "@/app/components/title/main-title";

export default function PerubahanJamTrading() {
  return (
    <div className="space-y-2">
      <MainTitle mainTitle="Perubahan Jam Trading" />
      <div className="bg-white rounded p-4 space-y-4">
        <div className="font-semibold">
          Perdagangan Efek di Pasar Reguler,Pasar Tunai dan Pasar Negosiasi
          dilakukan selama jam perdagangan setiap Hari Bursa dengan berpedoman
          pada waktu JATS
        </div>
        <hr />
        <div className="space-y-4">
          <div className="space-y-2">
            <div className="text-base font-semibold">
              Jam Perdagangan Pasar Reguler
            </div>
            <JamReguler />
          </div>
          <div className="space-y-2">
            <div className="text-base font-semibold">
              Jam Perdagangan Pasar Tunai
            </div>
            <JamTunai />
          </div>
          <div className="space-y-2">
            <div className="text-base font-semibold">
              Jam Perdagangan Pasar Negosiasi
            </div>
            <JamNego />
          </div>
          <div className="space-y-2">
            <div className="text-base font-semibold space-y-2">
              <div>
                Untuk Pasar Reguler menggunakan sesi Pra-Pembukaan, Pra
                Penutupan dan Pasca Penutupan yang dilakukan setiap Hari Bursa
                dengan jadwal sebagai berikut :
              </div>
              <div>Pra Pembukaan :</div>
            </div>
            <JamRegulerPraPasca />
          </div>
        </div>
      </div>
    </div>
  );
}
