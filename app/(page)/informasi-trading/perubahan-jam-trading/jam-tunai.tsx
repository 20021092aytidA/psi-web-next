import React from "react";

export default function JamTunai() {
  return (
    <div className="overflow-x-auto">
      <table className="table">
        <thead className="text-white bg-red-700 text-center">
          <tr>
            <th className="w-[30%]">Hari</th>
            <th className="w-[70%]">Waktu</th>
          </tr>
        </thead>
        <tbody className="bg-gray-100">
          <tr>
            <td>Senin - Kamis</td>
            <td className="text-center">Pukul 09:00:00 s/d 12:00:00</td>
          </tr>
          <tr>
            <td>Jumat</td>
            <td className="text-center">Pukul 09:00:00 s/d 11:30:00</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
