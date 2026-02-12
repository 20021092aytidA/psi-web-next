import pacificOnlineTrading from "../../../../public/asset/img/pacific-online-trading.jpg";
import MainTitle from "@/app/components/title/main-title";
import SubTitle from "@/app/components/title/sub-title";
import ApplicationDesc from "./application-description";

export default function OnlineTrading() {
  return (
    <div className="space-y-2">
      <MainTitle mainTitle="Pacific Online Trading" />
      <div className="bg-white rounded p-4 space-y-4">
        <ApplicationDesc />
        <SubTitle subTitle="Teknologi dan Keamanan" />
        <div className="bg-white rounded">
          <div className="bg-gray-100 p-2 rounded space list-disc list-inside">
            <span className="font-semibold  text-red-700">Pacific Online</span>{" "}
            telah menerapkan teknologi web yang paling berkembang saat ini,
            dengan menggunakan Java dan AJAX. Dengan penggunaan teknologi
            tersebut maka tampilan web menjadi lebih responsif.{" "}
            <span className="font-semibold text-red-700">Pacific Online</span>{" "}
            telah menggunakan SSL Web Server Certificate yang diperkuat dengan
            enkripsi 256-bit yang diterbitkan oleh global certification
            authority untuk menjamin keamanan transaksi dan data nasabah.
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="col-span-2 lg:col-span-1">
            <div className="space-y-2">
              <SubTitle subTitle="Fitur" />
              <div className="bg-white rounded p-2">
                <ul className="bg-gray-100 p-2 rounded space list-disc list-inside">
                  <li> News / Berita</li>
                  <li>Portofolio (Printable)</li>
                  <li>
                    Market Info: Running Trade, Stock Running, Personal Running,
                    Complete Indices, dll.
                  </li>
                  <li>
                    Summary: Stock Ranking, Broker Activity, Detail Transaction,
                    Historical Price, dll.
                  </li>
                  <li>
                    Order: Buy, Sell, Amend, Withdraw, Account Trade List, dll.
                  </li>
                  <li>Chart</li>
                  <li>Stock List</li>
                </ul>
              </div>
            </div>
          </div>
          <div className="col-span-2 lg:col-span-1">
            <div className="space-y-2">
              <SubTitle subTitle="Keuntungan" />
              <div className="bg-white rounded p-2">
                <ul className="bg-gray-100 p-2 rounded space list-disc list-inside">
                  <li> Order dapat dilakukan sendiri oleh nasabah</li>
                  <li>
                    Order akan dapat dieksekusi secara langsung dengan cepat
                  </li>
                  <li>
                    Peluang jual / beli saham di harga terbaik lebih besar
                  </li>
                  <li>Dapat melakukan last minute order</li>
                  <li>Cocok untuk nasabah dengan tipe daily trader</li>
                  <li>
                    Transaksi dapat dilakukan dimana saja sepanjang tersedia
                    komputer yang terkoneksi dengan internet
                  </li>
                  <li>
                    Nasabah tidak perlu melakukan instalasi software karena
                    dapat menggunakan browser yang telah tersedia di komputer.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
