import React from "react";
import { navLinkArr, NavLink } from "./nav-link";
import Link from "next/link";

export default function NavbarMobile() {
  const navLinkFilter = (navLink: NavLink): React.ReactNode => {
    if (navLink.urlLink) {
      return (
        <li>
          <Link href={navLink.urlLink}>{navLink.displayName}</Link>
        </li>
      );
    }

    if (navLink.childLink) {
      return (
        <li>
          <div>{navLink.displayName}</div>
          <ul className="p-2">
            {navLink.childLink.map((navLink: NavLink, idx: number) => {
              return (
                <li key={idx}>
                  <Link href={navLink.urlLink ?? "/"} key={idx}>
                    {navLink.displayName}
                  </Link>
                </li>
              );
            })}
          </ul>
        </li>
      );
    }
  };

  return (
    <div className="sm:hidden navbar-start">
      <div className="dropdown">
        <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M4 6h16M4 12h8m-8 6h16"
            />
          </svg>
        </div>
        <ul
          tabIndex={-1}
          className="menu menu-sm dropdown-content bg-red-700 rounded-box z-1 mt-3 w-52 p-2 shadow font-semibold"
        >
          {navLinkArr.map((navLink: NavLink, idx: number) => {
            return (
              <React.Fragment key={idx}>
                {navLinkFilter(navLink)}
              </React.Fragment>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
