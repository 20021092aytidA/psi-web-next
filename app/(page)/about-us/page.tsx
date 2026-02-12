import React from "react";
import aboutUsBanner from "../../../public/asset/img/about-us-banner.jpg";
import ProfilDirektur from "./management/profil-direktur";
import ProfilKomisaris from "./management/profil-komisaris";
import AboutCompany from "./company/about-company";
import VisiMisiCompany from "./company/visi-misi-company";

export default function AboutUsPage() {
  return (
    <div className="space-y-8">
      <img src={aboutUsBanner.src} alt="" />
      <ProfilDirektur />
      <ProfilKomisaris />
      <AboutCompany />
      <VisiMisiCompany />
    </div>
  );
}
