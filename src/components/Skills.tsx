import "./styles/Skills.css";
import { config } from "../config";

const Skills = () => {
  return (
    <div className="skills-section section-container" id="skills">
      <div className="skills-container">
        <h2>
          <span>Skills</span>
        </h2>
        <div className="skills-grid">
          {config.skillCategories.map((category, index) => (
            <div key={index} className="skills-card">
              <h3>{category.title}</h3>
              <div className="skills-tags">
                {category.items.map((item, i) => (
                  <div key={i} className="skills-tag">{item}</div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Skills;
