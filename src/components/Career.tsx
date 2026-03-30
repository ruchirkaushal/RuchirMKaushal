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
                <h4>Bachelor of Computer Applications</h4>
                <h5>IMS Ghaziabad</h5>
              </div>
              <h3>2023–26</h3>
            </div>
            <p>
              Gained foundational knowledge in computer science, software development,
              and data analysis. Focusing on diagnostic analytics and multidimensional transformation.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Data Research Analyst Intern</h4>
                <h5>Solytics Partners · Remote</h5>
              </div>
              <h3>2025</h3>
            </div>
            <p>
              July 2025 – August 2025. Spearheaded critical data preparation and sanitization
              pipelines; executed rigorous cleaning and validation of datasets;
              architected automated data-verification workflows using Python; fortified
              Risk and Compliance functions; and authored comprehensive technical documentation.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>CBSE Board</h4>
                <h5>Parevartan School</h5>
              </div>
              <h3>2023</h3>
            </div>
            <p>
              Completed senior secondary education with a focus on computer science and mathematics.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
