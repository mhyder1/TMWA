import SectionTitle from "../shared/SectionTitle";
import { siteConfig } from "../../data/siteConfig";

const Contact = () => {
  return (
    <section id="contact" class="contact section">
      <SectionTitle title="Contact" subtitle="For questions or concerns, please feel free to contact us." />
      <div class="container" data-aos="fade" data-aos-delay="100">
        <div class="row gy-4">
          <div class="col-lg-4"></div>

          <div class="col-lg-8">
            <div
              class="info-item d-flex"
              data-aos="fade-up"
              data-aos-delay="400"
            >
              <i class="bi bi-envelope flex-shrink-0"></i>
              <div>
                <h3>Email Us</h3>
                <p>{siteConfig.contactEmail}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
