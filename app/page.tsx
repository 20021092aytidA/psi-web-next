import AboutCompany from "./(page)/about-us/company/about-company";
import ApplicationDesc from "./(page)/produk/online-trading/application-description";
import GlobalInfo from "./(page)/side-content/global-info";
import News from "./(page)/side-content/news";
import ImageCarousel from "./components/image-carousel";
import MainTitle from "./components/title/main-title";
import NCFront from "../public/asset/img/NCfront.jpg";
import Link from "next/link";

export default function HomePage() {
  return (
    <div className="space-y-4">
      <div className="rounded p-4 bg-white">
        <ImageCarousel />
      </div>
      <div className="grid grid-cols-3 gap-4">
        <div className="col-span-3 lg:col-span-2 space-y-2">
          <MainTitle mainTitle="Product" />
          <div className="p-4 bg-white">
            <ApplicationDesc />
          </div>
          <AboutCompany />
        </div>
        <div className="hidden lg:block lg:col-span-1">
          <div className="max-h-100 lg:max-h-full">
            <News />
          </div>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-4">
        <div className="hidden lg:block  lg:col-span-1">
          <div className="max-h-100 lg:max-h-full">
            <GlobalInfo />
          </div>
        </div>
        <div className="col-span-3 lg:col-span-2 space-y-2">
          <MainTitle mainTitle="Non Cancelation Period" />
          <div className="p-4 bg-white space-y-2">
            <img src={NCFront.src} alt="" />
            <div className="p-2 bg-gray-100 rounded">
              Non-Cancelation Period adalah periode tertentu pada sesi
              Pra-Pembukaan (Pre-opening) dan Pra-Penutupan (Pre-closing) dimana
              pesanan yang telah masuk tidak dapat diubah dan/atau dibatalkan,
              namun tetap dapat input pesanan jual/beli yang baru. Penerapan
              non-cancellation period diharapkan dapat meredam pembentukan harga
              semu pada sesi pre-opening dan pre-closing, serta meminimalisir
              potensi aksi spoofing sehingga proses pembentukan harga menjadi
              lebih wajar.
            </div>
            <div className="grid place-items-end">
              <Link
                className="font-semibold text-red-700 hover:underline text-end"
                href="/informasi-trading"
              >
                Detail
              </Link>
            </div>
          </div>
        </div>
      </div>
      <div className="lg:hidden grid grid-cols-2">
        <div className="max-h-100 lg:max-h-full">
          <News />
        </div>
        <div className="max-h-100 lg:max-h-full">
          <GlobalInfo />
        </div>
      </div>
    </div>
  );
}
