import tradeAnywhereBanner from "../../../public/asset/img/trade-anywhere-banner.png";
import Jasa from "./jasa/jasa";
import OnlineTrading from "./online-trading/online-trading";

export default function ProdukPage() {
  return (
    <div className="space-y-4">
      <img src={tradeAnywhereBanner.src} alt="" />
      <OnlineTrading />
      <Jasa />
    </div>
  );
}
