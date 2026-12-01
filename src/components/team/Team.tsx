import { Fragment } from "preact";
import SectionTitle from "../shared/SectionTitle";
import { teamMembers, committeeChairpersons } from "../../data/teamData";

const Team = () => {
  return (
    <section id="team" class="team section">
      <SectionTitle title="2025-27 Leadership Team" />

      <div class="container">
        <div class="row">
          {teamMembers.map(({ name, role, image, delay }) => (
            <div
              key={name}
              class="col-lg-4 col-md-6 d-flex"
              data-aos="fade-up"
              data-aos-delay={delay}
            >
              <div class="member">
                <img src={image} class="img-fluid" alt={name} />
                <div class="member-content">
                  <h4>{name}</h4>
                  <span>{role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div class="container mt-5">
        <div class="col-lg-7 about" data-aos="fade-up" data-aos-delay="100">
          <h2>2025-27 Committee Chairperson</h2>
          <ul>
            {committeeChairpersons.map(({ label, members }) => (
              <Fragment key={label}>
                <li>
                  <i class="bi bi-check-circle"></i>{" "}<span>{label}</span>
                </li>
                {members && members.length > 0 && (
                  <ul>
                    {members.map((member) => (
                      <li key={member} style={{ marginLeft: "5rem" }}>
                        <span>{member}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </Fragment>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Team;
