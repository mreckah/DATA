import "./styles/CallToAction.css";
import { asset } from "../utils/asset";

const CallToAction = () => {
  return (
    <div className="cta-section">
      <div className="cta-buttons">
        <a href={asset("images/reusme-on-enn.pdf")} target="_blank" rel="noopener noreferrer" className="cta-btn cta-btn-play" data-cursor="disable">
          Download CV →
        </a>
      </div>
    </div>
  );
};

export default CallToAction;
