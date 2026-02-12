import { companyLink, linkArr } from "./company-link";
import ojkLogo from "../../../public/asset/img/ojk02.jpg";
import TextAddress from "../address/text-address";

export default function FooterMain() {
  const copyrightText: React.ReactNode = (
    <>
      Copyright @ 2026 -{" "}
      <span className="font-semibold">
        <a href="https://www.pacificsekuritas.id/" className="hover:underline">
          PT Pacific Sekuritas Indonesia
        </a>
      </span>
    </>
  );

  return (
    <footer>
      <div className="px-16 py-2 grid grid-cols-25 bg-white place-items-center gap-4">
        {linkArr.map((link: companyLink, idx: number) => {
          return (
            <div className="col-span-5" key={idx}>
              <a href={link.urlLink} target="_blank">
                <img src={link.logo} alt="" />
              </a>
            </div>
          );
        })}
      </div>
      <div className="text-xs sm:text-sm min-h-40 md:min-h-20 bg-red-700 px-10 py-5 grid grid-cols-2">
        <div className="col-span-1 spacing-y-2">
          {copyrightText}
          <div className="mt-2">
            PT Pacific Sekuritas Indonesia Terdaftar dan Diawasi Oleh
          </div>
          <a href="https://www.ojk.go.id/">
            <img src={ojkLogo.src} alt="" />
          </a>
        </div>
        <div className="col-span-1 text-end">
          <TextAddress />
        </div>
      </div>
    </footer>
  );
}
