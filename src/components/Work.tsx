import "./styles/Work.css";

const projects = [
  {
    title: "Hybrid Vision System for Lane & Object Recognition",
    category: "Lane and Object Recognition",
    description: "Designed a real-time computer vision system combining classical image processing with deep learning for lane detection and road-object recognition.",
    tools: "Python, OpenCV, YOLOv5",
    image: "/images/hybrid_vision.png?v=2",
    link: "",
  },
  {
    title: "Retail Sales Dashboard",
    category: "Interactive Dashboard",
    description: "Performed end-to-end retail sales data analysis including cleaning, transformation, and trend identification. Built an interactive Excel dashboard.",
    tools: "Microsoft Excel, Pivot Tables, Slicers, Charts",
    image: "/images/retail_dashboard.png?v=2",
    link: "",
  },
];

const Work = () => {
  return (
    <div className="work-section" id="projects">
      <div className="work-container section-container">
        <h2>
          My <span>Projects</span>
        </h2>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <div className="project-card" key={index}>
              <div className="project-image-box">
                <img src={project.image} alt={project.title} />
              </div>
              <div className="project-info">
                <div className="project-header">
                  <span className="project-number">0{index + 1}</span>
                  <div className="project-title-area">
                    <h3>{project.title}</h3>
                    <p className="project-desc">{project.description}</p>
                  </div>
                </div>
                <div className="project-tools-container">
                  <div className="project-tools-content">
                    <span className="tools-label">TOOLS & FEATURES</span>
                    <p className="project-tools-text">{project.tools}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;
