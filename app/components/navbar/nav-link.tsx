export interface NavLink {
  displayName: string;
  urlLink?: string;
  isOpenNewTab?: boolean;
  childLink?: NavLink[];
}

export const navLinkArr: NavLink[] = [
  {
    displayName: "Resources",
    childLink: [
      { displayName: "Produk", urlLink: "/produk" },
      { displayName: "Informasi Trading", urlLink: "/informasi-trading" },
      {
        displayName: "Formulir Pembukaan Rekening",
        urlLink: "formulir-pembukaan-rekening",
      },
      { displayName: "Download", urlLink: "download" },
    ],
  },
  {
    displayName: "Links",
    childLink: [
      {
        displayName: "Bursa Efek Indonesia",
        urlLink: "https://www.idx.co.id/id",
        isOpenNewTab: true,
      },
      {
        displayName: "Otoritas Jasa Keuangan",
        urlLink: "https://www.ojk.go.id/Default.aspx",
        isOpenNewTab: true,
      },
      {
        displayName: "KPEI",
        urlLink: "https://www.idclear.co.id/id",
        isOpenNewTab: true,
      },
      {
        displayName: "KSEI",
        urlLink: "https://www.ksei.co.id/id",
        isOpenNewTab: true,
      },
      {
        displayName: "Akses KSEI",
        urlLink: "https://akses.ksei.co.id/",
        isOpenNewTab: true,
      },
    ],
  },

  {
    displayName: "About Us",
    urlLink: "about-us",
  },
  {
    displayName: "Contact Us",
    urlLink: "/contact-us",
  },
  {
    displayName: "Disclaimer",
    urlLink: "/disclaimer",
  },
];
