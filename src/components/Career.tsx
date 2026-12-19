import "./styles/Career.css";
import { config } from "../config";

const getDisplayYear = (period: string) => {
  if (period.includes("Present")) return "NOW";
  if (period.includes(" - ")) {
    return period.split(" - ")[0]; // Show start year for ranges
  }
  return period; // Single year like "2021"
};

const Career = () => {
  return (
    <div className="career-section section-container" id="career">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          {config.experiences.map((exp, index) => (
            <div key={index} className="career-info-box">
              <div className="career-info-in">
                <div className="career-role">
                  {"logo" in exp && exp.logo && (
                    <img className="career-company-logo" src={exp.logo} alt={exp.company} loading="lazy" />
                  )}
                  <h4>{exp.position}</h4>
                  <h5>{exp.company}{exp.project && ` — ${exp.project}`}</h5>
                </div>
                <h3>{getDisplayYear(exp.period)}</h3>
              </div>
              <div className="career-info-detail">
                <p>{exp.description}</p>
                <ul className="career-responsibilities">
                  {exp.responsibilities.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
                <div className="career-tech-flex">
                  {exp.technologies.map((tech, i) => (
                    <div key={i} className="career-tech-tag">{tech}</div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Career;
