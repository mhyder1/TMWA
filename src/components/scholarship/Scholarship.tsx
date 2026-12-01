import SectionTitle from "../shared/SectionTitle";
import { siteConfig } from "../../data/siteConfig";

const Scholarship = () => {
  return (
    <section id="scholarship" class="features section features-2">
      <SectionTitle title="Scholarship" subtitle="Apply for the 2026 TMWA Scholarship!" />

      <div class="container">
        <div class="row gy-4 justify-content-between">
          <div
            class="features-image col-lg-4 d-flex align-items-center"
            data-aos="fade-up"
          >
            <img src="/img/scholarship.jpg" class="img-fluid" alt="" />
          </div>
          <div class="col-lg-7 d-flex flex-column justify-content-top">
            <div
              class="features-item d-flex"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              <i class="bi bi-mortarboard flex-shrink-0"></i>
              <div>
                <h4>
                  <a href={siteConfig.links.scholarship} target="_blank">
                    Apply Now
                  </a>
                </h4>
                <p>The deadline to apply is December 5, 2026</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Scholarship;
