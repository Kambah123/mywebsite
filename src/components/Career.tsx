import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Brand Designer</h4>
                <h5>Independent</h5>
              </div>
              <h3>2021</h3>
            </div>
            <p>
              Created visual identities, social media campaigns, UI systems, and marketing assets for startups, creators, and technology brands.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Full Stack Developer</h4>
                <h5>Freelance</h5>
              </div>
              <h3>2022</h3>
            </div>
            <p>
              Designed and developed custom web applications, dashboards, eCommerce platforms, and automation systems for clients across multiple industries.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Founder & Creative Developer</h4>
                <h5>Independent</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Building AI products, SaaS platforms, and premium digital brands for startups and businesses while leading end-to-end product development.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
