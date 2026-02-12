import React from "react";

export default function FraksiBaru() {
  return (
    <div className="overflow-x-auto">
      <table className="table">
        <thead className="text-white bg-red-700 text-center">
          <tr>
            <th colSpan={3}>Baru</th>
          </tr>
          <tr>
            <th className="w-[50%]">Kelompok Harga</th>
            <th className="w-[20%]">Fraksi Harga</th>
            <th className="w-[30%]">Maks Perubahan</th>
          </tr>
        </thead>
        <tbody className="bg-gray-100">
          <tr>
            <td>{"< Rp200"}</td>
            <td>{"Rp1,-"}</td>
            <td>{"Rp10,-"}</td>
          </tr>
          <tr>
            <td>{"Rp200 - < Rp500"}</td>
            <td>{"Rp2,-"}</td>
            <td>{"Rp20,-"}</td>
          </tr>
          <tr>
            <td>{"Rp500 - < Rp2.000"}</td>
            <td>{"Rp5,-"}</td>
            <td>{"Rp50,-"}</td>
          </tr>
          <tr>
            <td>{"Rp2.000 - < Rp5.000"}</td>
            <td>{"Rp10,-"}</td>
            <td>{"Rp100,-"}</td>
          </tr>
          <tr>
            <td>{"≥ Rp5.000"}</td>
            <td>{"Rp25,-"}</td>
            <td>{"Rp250,-"}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
