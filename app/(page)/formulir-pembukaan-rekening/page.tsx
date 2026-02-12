import TextAddress from "@/app/components/address/text-address";
import tradeAnywhereBanner from "../../../public/asset/img/trade-anywhere-banner.png";
import MainTitle from "@/app/components/title/main-title";

export default function FormulirPembukaanRekeningPage() {
  return (
    <div className="space-y-4">
      <img src={tradeAnywhereBanner.src} alt="" />
      <div className="space-y-2">
        <MainTitle mainTitle="Profil Direksi" />
        <div className="bg-white rounded p-4 space-y-2">
          <div className="text-base font-semibold">
            Langkah-langkah untuk mendapatkan fasilitas Pacific Online
          </div>
          <ul className="bg-gray-100 p-2 rounded list-decimal list-inside">
            <li>
              Formulir pembukaan rekening efek dapat diunduh melalui:{" "}
              <a
                className="text-red-700 font-semibold hover:underline"
                href="https://opening-pacific-ap.bofis.id/"
                target="_blank"
              >
                Online Account Opening
              </a>{" "}
              atau menghubungi Customer Service kami di <b>(021) 39502900</b>.
            </li>
            <li>
              Formulir pembukaan rekening efek dikembalikan setelah diisi secara
              lengkap dan benar, ditanda tangani di atas materai, serta
              dilampiri fotokopi bukti identitas diri yang masih berlaku dan
              bukti setor deposit kepada Customer service. Anda juga bisa
              mengirimkan dokumen anda ke kantor Pusat kami:
              <div className="my-4 font-semibold">
                <TextAddress />
                <div className="text-xs font-bold">
                  (formulir yang tidak ditanda tangani akan dikembalikan dan
                  akan memperlambat proses pembukaan rekening efek)
                </div>
              </div>
            </li>
            <li>
              Jumlah minimum investasi sebesar Rp.25,000,000,- dapat di transfer
              ke salah satu nomor rekening dana nasabah (RDN).
            </li>
            <li>
              Nasabah akan menerima konfirmasi pembukaan rekening efek beserta
              User ID dan Password.
            </li>
            <li>
              Nasabah dapat menggunakan User ID dan Password untuk mengakses
              fasilitas{" "}
              <span className="text-red-700 font-semibold">Pacific Online</span>
              .
            </li>
          </ul>
          <div className="text-left">
            <b>DISCLAIMER:</b> PT Pacific Sekuritas Indonesia telah diberi
            ijin/persetujuan untuk menyajikan Data Bursa Efek Indonesia oleh PT
            Bursa Efek Indonesia. Data BEI hanya dapat digunakan untuk keperluan
            sendiri dan bahwa distribusi, publikasi dan/atau reproduksi lebih
            lanjut kepada pihak lain adalah dilarang dalam bentuk apapun.
          </div>
        </div>
      </div>
    </div>
  );
}
