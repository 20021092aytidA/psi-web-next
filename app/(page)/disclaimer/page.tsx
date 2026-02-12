import MainTitle from "@/app/components/title/main-title";
import tradeAnywhereBanner from "../../../public/asset/img/trade-anywhere-banner.png";

export default function DisclaimerPage() {
  return (
    <div className="space-y-4">
      <img src={tradeAnywhereBanner.src} alt="" />
      <div className="space-y-2">
        <MainTitle mainTitle="Disclaimer" />
        <div className="col-span-2  sm:col-span-1 bg-white rounded p-4">
          <div className="bg-gray-100 p-2 rounded space-y-2 text-justify">
            <div>
              PT. Pacific Sekuritas Indonesia telah mendapat persetujuan dari
              Bursa Efek Indonesia berdasarkan surat persetujuan no.
              S-04399/BEI.PSH/07-2011 tertanggal 4 Juli 2011, untuk dapat
              menampilkan data seperti Index, Top Active, Top Gainers, Top
              Losers, Top Frequency, Top Value dan Top Volume, tertunda 10
              (sepuluh) menit pada website untuk keperluan sendiri serta tidak
              mendistribusikan lebih lanjut kepada pihak lain.
            </div>
            <div>
              PT. Pacific Sekuritas Indonesia tidak melakukan/memiliki aktivitas
              transaksi Repurchase Agreement (REPO).
            </div>
            <div>
              <a
                className="text-blue-700 font-semibold hover:underline"
                href="https://pacificsekuritas.id/Download/Laporan%20Tahunan%20Pelaksanaan%20Tata%20Kelola%20Terintegrasi%20Konglomerasi%20Keuangan%20Grup%20Pacific%20Per%202017.pdf"
                target="_blank"
              >
                Laporan Tahunan Pelaksanaan Tata Kelola Terintegrasi
                Konglomerasi Keuangan Grup Pacific Per 2017
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
