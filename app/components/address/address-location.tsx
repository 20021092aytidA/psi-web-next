import psiLogo from "../../../public/asset/img/psi-logo.png";
import TextAddress from "./text-address";

export default function AddressLocation() {
  return (
    <div className="p-4 space-y-4">
      <div>
        <img src={psiLogo.src} alt="" />
      </div>
      <div className="p-4 bg-gray-100 rounded space-y-1">
        <TextAddress />
      </div>
    </div>
  );
}
