import MainTitle from "@/app/components/title/main-title";
import React from "react";

export default function VisiMisiCompany() {
  const visi: string =
    "Menjadi perusahaan efek terkemuka di Indonesia yang bersandarkan pada semangat dan nilai-nilai yaitu kejujuran, ketekunan, pelayanan, pengalaman dan disiplin.";

  const misi: string[] = [
    "Berinvestasi untuk mencapai keuntungan maksimal dengan tetap memperhatikan risiko usaha Berupaya untuk terus meningkatkan kinerja Perusahaan dengan tetap memperhatikan kepentingan Pemegang Saham, Nasabah, Karyawan dan pihak-pihak lain yang berkepentingan",
    "Berupaya untuk terus meningkatkan kinerja Perusahaan dengan tetap memperhatikan kepentingan Pemegang Saham, Nasabah, Karyawan dan pihak-pihak lain yang berkepentingan",
  ];

  return (
    <div className="space-y-2">
      <MainTitle mainTitle="Visi dan Misi" />
      <div className="grid grid-cols-3 gap-2">
        <div className="col-span-3 lg:col-span-1 bg-white rounded p-4 space-y-2">
          <div className="flex justify-between items-center">
            <div className="text-base font-semibold">Visi</div>
          </div>
          <div className="bg-gray-100 p-2 rounded">{visi}</div>
        </div>
        <div className="col-span-3 lg:col-span-2 bg-white rounded p-4 space-y-2">
          <div className="flex justify-between items-center">
            <div className="text-base font-semibold">Misi</div>
          </div>
          <ul className="bg-gray-100 p-2 rounded space-y-2 list-disc list-inside">
            {misi.map((misi: string, idx: number) => {
              return <li key={idx}>{misi}</li>;
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}
