import { navLinks, siteConfig } from "../../data/siteConfig";

const Header = () => {
  return (
    <header id="header" class="header d-flex align-items-center fixed-top">
      <div class="container-fluid container-xl position-relative d-flex align-items-center justify-content-between">
        <a href="index.html" class="logo d-flex align-items-center">
          <h1 class="sitename" title={siteConfig.fullName}>
            {siteConfig.brand}
          </h1>
        </a>

        <nav id="navmenu" class="navmenu">
          <ul>
            {navLinks.map(({ label, href, active }) => (
              <li key={href}>
                <a href={href} class={active ? "active" : ""}>
                  {label}
                </a>
              </li>
            ))}
            <li>
              <a href={siteConfig.links.donate} target="_blank">
                <button class="donate-button">DONATE</button>
              </a>
            </li>
          </ul>
          <i class="mobile-nav-toggle d-xl-none bi bi-list"></i>
        </nav>
      </div>
    </header>
  );
};

export default Header;
