import MainTitle from "@/app/components/title/main-title";
import React from "react";

export default function AboutCompany() {
  return (
    <div className="space-y-2">
      <MainTitle mainTitle="About Us" />
      <div className="col-span-2  sm:col-span-1 bg-white rounded p-4">
        <div className="bg-gray-100 p-2 rounded space-y-2 text-justify">
          <div>
            PT. Pacific Sekuritas Indonesia merupakan salah satu anak perusahaan
            PT Pacific Strategic Financial, Tbk., yang telah secara resmi
            mencatatkan sahamnya (Initial Public Offering) di Bursa Efek
            Indonesia pada bulan Desember 2002 dengan kode APIC.
          </div>
          <div>
            PT. Pacific Sekuritas Indonesia adalah perusahaan sekuritas yang
            sudah menjadi anggota Bursa Efek Indonesia (BEI) dengan kode 'AP'.
            PT. Pacific Sekuritas Indonesia (selanjutnya disingkat 'Perusahaan')
            telah mendapatkan izin usaha sebagai perantara dan pedagang efek
            serta penjamin emisi efek dari BAPEPAM LK (yang sekarang telah
            berubah menjadi Otoritas Jasa Keuangan-OJK). Dalam menjalankan
            bisnisnya, Perusahaan senantiasa menawarkan produk dan layanan
            terbaik kepada Mitra Bisnis dan Nasabahnya, demi meminimalkan risiko
            mereka dalam berinvestasi di Pasar Modal Indonesia.
          </div>
          <div>
            Pada kuartal ketiga 2013, Perusahaan meluncurkan layanan online
            trading dengan nama 'Pacific Online'. Hal ini merupakan perwujudan
            komitmen Perusahaan bagi Mitra Bisnis dan Nasabahnya untuk
            memberikan produk dan layanan terbaik serta memperluas basis Nasabah
            ritel. Dalam memperluas basis Nasabah ritel ini, Perusahaan akan
            melakukan sejumlah program sosialisasi dan edukasi bagi masyarakat ,
            khususnya Nasabah potensial.
          </div>
          <div>
            Selaras dengan perkembangan bisnis pasar modal dari masa ke masa dan
            komitmen untuk pengembangan Pasar Modal Indonesia, Perusahaan akan
            memperluas jaringan kantor pemasaran di kota-kota potensial di
            Indonesia serta meningkatkan kapasitas sumber daya manusia yang
            berkualitas.
          </div>
        </div>
      </div>
    </div>
  );
}
