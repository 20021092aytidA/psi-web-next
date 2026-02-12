import Link from "next/link";
import { navLinkArr, NavLink } from "./nav-link";
import React from "react";
import psiLogo from "../../../public/asset/img/psi-logo.png";

export default function NavbarDesktop() {
  const navLinkFilter = (navLink: NavLink): React.ReactNode => {
    if (navLink.urlLink) {
      return (
        <li className="hover:underline">
          <Link href={navLink.urlLink}>{navLink.displayName}</Link>
        </li>
      );
    }

    if (navLink.childLink) {
      return (
        <li className="hover:underline">
          <details>
            <summary>{navLink.displayName}</summary>
            <ul className="bg-white w-50 z-1">
              {navLink.childLink.map((navLink: NavLink, idx: number) => {
                return (
                  <li key={idx} className="text-red-700">
                    <Link
                      href={navLink.urlLink ?? "/"}
                      key={idx}
                      className="hover:underline"
                      target={`${navLink.isOpenNewTab ? "_blank" : ""}`}
                    >
                      {navLink.displayName}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </details>
        </li>
      );
    }
  };

  return (
    <div className="hidden sm:flex menu menu-horizontal font-semibold items-center p-0 space-x-2">
      <div className="bg-white h-full">
        <Link href="/">
          <img className="px-2 py-1" src={psiLogo.src} alt="" />
        </Link>
      </div>
      {navLinkArr.map((navLink, idx: number) => {
        return (
          <React.Fragment key={idx}>{navLinkFilter(navLink)}</React.Fragment>
        );
      })}
    </div>
  );
}
