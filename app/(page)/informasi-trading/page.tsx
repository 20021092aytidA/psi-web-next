import tradeAnywhereBanner from "../../../public/asset/img/trade-anywhere-banner.png";
import InfromasiT2 from "./informasi-t2/InformasiT2";
import PerubahanFraksi from "./perubahan-fraksi/perubahan-fraksi";
import PerubahanJamTrading from "./perubahan-jam-trading/perubahan-jam-trading";

export default function InformasiTrading() {
  return (
    <div className="space-y-4">
      <img src={tradeAnywhereBanner.src} alt="" />
      <div className="space-y-8">
        <PerubahanFraksi />
        <PerubahanJamTrading />
        <InfromasiT2 />
      </div>
    </div>
  );
}
