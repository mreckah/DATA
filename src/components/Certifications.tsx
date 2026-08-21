import "./styles/Certifications.css";
import { config } from "../config";

const Certifications = () => {
  return (
    <div className="certifications-section section-container" id="certifications">
      <div className="certifications-container">
        <h2>
          <span>Certifications</span>
        </h2>
        <div className="certifications-grid">
          {config.certifications.map((cert, index) => {
            const cardContent = (
              <>
                <div className="certification-badge">
                  <img src={cert.logo} alt={cert.issuer} loading="lazy" decoding="async" />
                </div>
                <div className="certification-info">
                  <h4>{cert.issuer}</h4>
                  <h3>{cert.title}</h3>
                  <span className="certification-date">{cert.date}</span>
                </div>
              </>
            );
            return cert.link ? (
              <a
                key={index}
                className="certification-card certification-card-link"
                href={cert.link}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="disable"
              >
                {cardContent}
              </a>
            ) : (
              <div key={index} className="certification-card">
                {cardContent}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Certifications;
