import MainTitle from "@/app/components/title/main-title";
import NCBack from "../../../../public/asset/img/NCback.jpg";
import NCFront from "../../../../public/asset/img/NCfront.jpg";

export default function InfromasiT2() {
  return (
    <div className="space-y-2">
      <MainTitle mainTitle="Non Cancelation Period" />
      <img src={NCBack.src} alt="" />
      <img src={NCFront.src} alt="" />
    </div>
  );
}
