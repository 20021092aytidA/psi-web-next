import MainTitle from "@/app/components/title/main-title";
import tradeAnywhereBanner from "../../../public/asset/img/trade-anywhere-banner.png";

export default function DownloadPage() {
  return (
    <div className="space-y-4">
      <img src={tradeAnywhereBanner.src} alt="" />
      <div className="space-y-2">
        <MainTitle mainTitle="Download" />
        <div className="bg-white rounded p-4 space-y-2">
          <a
            className="block text-red-700 hover:underline font-semibold"
            href="https://pacificsekuritas.id/"
            target="_blank"
          >
            Account Opening Page
          </a>
          <a
            className="block text-red-700 hover:underline font-semibold"
            href="https://pacificsekuritas.id/Download/Laporan%20Tahunan%20Pelaksanaan%20Tata%20Kelola%20Terintegrasi%20Konglomerasi%20Keuangan%20Grup%20Pacific%20Per%202017.pdf"
            target="_blank"
          >
            Laporan Tahunan Pelaksanaan Tata Kelola Terintegrasi Konglomerasi
            Keuangan Grup Pacific Per 2017
          </a>
          <a
            className="block text-red-700 hover:underline font-semibold"
            href="http://pacificsekuritas.id/Download/Pengumuman%20T+2.pdf"
            target="_blank"
          >
            Pengumuman Penyelesaian T+2
          </a>
        </div>
      </div>
    </div>
  );
}
