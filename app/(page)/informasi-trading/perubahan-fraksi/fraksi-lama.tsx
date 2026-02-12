import React from "react";

export default function FraksiLama() {
  return (
    <div className="overflow-x-auto">
      <table className="table">
        <thead className="text-white bg-red-700 text-center">
          <tr>
            <th colSpan={3}>Lama</th>
          </tr>
          <tr>
            <th className="w-[50%]">Kelompok Harga</th>
            <th className="w-[20%]">Fraksi Harga</th>
            <th className="w-[30%]">Maks Perubahan</th>
          </tr>
        </thead>
        <tbody className="bg-gray-100">
          <tr>
            <td>{"< Rp500"}</td>
            <td>{"Rp1,-"}</td>
            <td>{"Rp20,-"}</td>
          </tr>
          <tr>
            <td>{"Rp500 - < Rp5.000"}</td>
            <td>{"Rp5,-"}</td>
            <td>{"Rp100,-"}</td>
          </tr>
          <tr>
            <td>{"≥ Rp5.000"}</td>
            <td>{"Rp25,-"}</td>
            <td>{"Rp500,-"}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
