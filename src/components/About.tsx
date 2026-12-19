import "./styles/About.css";
import { config } from "../config";

const About = () => {
  return (
    <div className="about-section" id="about">
      <div className="about-me">
        <h3 className="title">{config.about.title}</h3>
        <p className="para">
          {config.about.description}
        </p>
        <div className="about-meta">
          <div>
            <span>School</span>
            <p>{config.about.school}</p>
          </div>
          <div>
            <span>Specialization</span>
            <p>{config.about.specialization}</p>
          </div>
          <div>
            <span>Education</span>
            <p>{config.about.educationDates}</p>
          </div>
          <div>
            <span>Location</span>
            <p>{config.about.location}</p>
          </div>
        </div>
        <div className="about-stats">
          {config.about.stats.map((stat, index) => (
            <div key={index} className="about-stat">
              <h4>{stat.value}</h4>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default About;
