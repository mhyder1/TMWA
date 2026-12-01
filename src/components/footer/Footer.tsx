import { socialLinks } from "../../data/siteConfig";

const Footer = () => {
  return (
    <footer id="footer" class="footer light-background">
      <div class="container">
        <h3 class="sitename">Follow Us</h3>
        <div class="social-links d-flex justify-content-center">
          {socialLinks.map(({ icon, href }) => (
            <a key={href} href={href} target="_blank">
              <i class={icon}></i>
            </a>
          ))}
        </div>
        <div class="container">
          <div class="copyright">
            <span>Copyright</span> <strong class="px-1 sitename">Avilon</strong>{" "}
            <span>All Rights Reserved</span>
          </div>
          <div class="credits">
            Designed by <a href="https://bootstrapmade.com/">BootstrapMade</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
