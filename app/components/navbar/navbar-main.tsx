import NavbarDesktop from "./navbar-desktop";
import NavbarMobile from "./navbar-mobile";

export default function NavbarMain() {
  return (
    <header className="bg-red-700 flex items-center">
      <NavbarDesktop />
      <NavbarMobile />
    </header>
  );
}
