import React from "react";

export default function JamRegulerPraPasca() {
  return (
    <div className="overflow-x-auto">
      <table className="table">
        <thead className="text-white bg-red-700 text-center">
          <tr>
            <th className="w-[30%]">Waktu</th>
            <th className="w-[70%]">Agenda</th>
          </tr>
        </thead>
        <tbody className="bg-gray-100">
          <tr>
            <td>Pukul 08:45:00 s/d 08:59:59</td>
            <td className="text-center">
              Anggota Bursa Efek memasukkan Jual dan atau permintaan Beli
            </td>
          </tr>
          <tr>
            <td>Pukul 08:55:01 s/d 08:59:59</td>
            <td className="text-center">
              JATS melakukan proses pembentukan Harga Pembukaan dan
              memperjumpakan penawaran jual dengan permintaan beli pada harga
              pembukaan berdasarkan price dan time priority
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
