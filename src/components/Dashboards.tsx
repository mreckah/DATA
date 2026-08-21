import "./styles/Dashboards.css";
import { config } from "../config";

const Dashboards = () => {
  return (
    <div className="dashboards-section section-container" id="dashboards">
      <div className="dashboards-container">
        <h2>
          Live <span>Dashboards</span>
        </h2>
        <p className="dashboards-intro">
          A selection of interactive Power BI dashboards built in Microsoft Fabric, spanning retail,
          finance, HR analytics, and sports data. Some views require tenant access to open.
        </p>
        <div className="dashboards-grid">
          {config.dashboards.map((dashboard, index) => {
            const cardContent = (
              <>
                <div className="dashboard-preview">
                  <img src={dashboard.image} alt={dashboard.title} loading="lazy" decoding="async" />
                </div>
                <h3>{dashboard.title}</h3>
                <p>{dashboard.description}</p>
              </>
            );
            return dashboard.link ? (
              <a
                key={index}
                className="dashboard-card dashboard-card-link"
                href={dashboard.link}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="disable"
              >
                {cardContent}
              </a>
            ) : (
              <div key={index} className="dashboard-card">
                {cardContent}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Dashboards;
