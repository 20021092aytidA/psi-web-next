import MainTitle from "@/app/components/title/main-title";

export default function Jasa() {
  return (
    <div className="space-y-2">
      <MainTitle mainTitle="Product" />
      <div className="bg-white rounded p-4 space-y-4">
        <div className="space-y-2">
          <div className="text-base font-semibold">Perantara Pedagang Efek</div>
          <div className="bg-gray-100 p-2 space-y-2 rounded text-justify">
            <div>
              Divisi ini memberikan pelayanan jual beli efek kepada nasabah
              individu maupun institusi dengan mengeksekusi pesanan beli maupun
              jual tersebut kedalam sistem perdagangan yang terkoneksi dengan
              Bursa Efek Indonesia secara remote trading. Divisi perantara
              pedagang efek ini juga menyediakan informasi terkini kepada para
              nasabah, baik diperoleh dari tim riset maupun dari pasar.
              Prioritas harga maupun prioritas waktu merupakan pertimbangan
              utama dalam menerima dan mengeksekusi pesanan nasabah-nasabah
              Perseroan.
            </div>
            <div>
              Dalam operasional sehari-hari antara front office (Marketing
              Departemen) dan back office (Pembukuan, Manajemen Risiko,
              Kustodian, Teknologi Informasi) telah terintegrasi dalam suatu
              sistem. Sistem tersebut beroperasi secara real time sehingga
              memungkinkan adanya pengendalian secara real time oleh manajemen.
            </div>
          </div>
        </div>
        <div className="space-y-2">
          <div className="text-base font-semibold">Pendapatan Tetap</div>
          <div className="bg-gray-100 p-2 space-y-2 rounded text-justify">
            <div>
              Divisi pendapatan tetap bertujuan untuk melayani nasabah individu
              dan institusi, dengan jangka waktu investasi lebih panjang.
              Instrumen pendapatan tetap serta jasa-jasa yang tersedia bagi
              nasabah meliputi:
            </div>
            <ul className="list-disc list-inside">
              <li>Obligasi, Commercial Paper, Promissory Note</li>
              <li>Penjamin emisi pendapatan tetap</li>
            </ul>
          </div>
        </div>
        <div className="space-y-2">
          <div className="text-base font-semibold">Bank Investasi</div>
          <div className="bg-gray-100 p-2 space-y-2 rounded text-justify">
            <div>
              Perseroan memberikan jasa dengan menjadi penasihat strategi dan
              struktur perusahaan, pengumpulan modal, penggabungan dan akuisisi,
              restrukturisasi serta hal-hal umum yang menyangkut antara lain:
              keuangan perusahaan, proyeksi keuangan, penggabungan usaha dan
              lain-lain Perseroan juga partisipasi dalam kegiatan Penjamin Emisi
              Saham dan Obligasi, sebagai penjamin emisi efek, jasa yang kami
              berikan meliputi:
            </div>
            <ul className="list-disc list-inside">
              <li>
                Nasihat atas kondisi operasional dan keuangan calon emiten
              </li>
              <li>
                Nasihat mengenai kewajiban dan peraturan dari pemerintah dalam
                hal go public
              </li>
              <li>
                Nasihat atas jenis efek dan jumlah saham yang layak untuk
                ditawarkan
              </li>
              <li>
                Bekerjasama dengan penerbit dalam menentukan harga saham yang
                ditawarkan
              </li>
              <li>
                Koordinasi dengan institusi pendukung yang relevan dalam proses
                go public, dan jasa lain yang terkait
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
