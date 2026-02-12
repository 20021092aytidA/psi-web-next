import beiLogo from "../../../public/asset/img/bei02.jpg";
import ojkLogo from "../../../public/asset/img/ojk02.jpg";
import kpeiLogo from "../../../public/asset/img/kpei002.jpg";
import kseiLogo from "../../../public/asset/img/ksei02.jpg";
import aksesKSEILogo from "../../../public/asset/img/akses-ksei02.jpg";

export type companyLink = {
  urlLink: string;
  logo: string;
};

export const linkArr: companyLink[] = [
  { urlLink: "https://www.idx.co.id/", logo: beiLogo.src },
  { urlLink: "http://www.ojk.go.id/", logo: ojkLogo.src },
  { urlLink: "http://www.idclear.co.id/", logo: kpeiLogo.src },
  { urlLink: "http://www.ksei.co.id/", logo: kseiLogo.src },
  { urlLink: "http://akses.ksei.co.id/", logo: aksesKSEILogo.src },
];
