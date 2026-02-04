import React from "react";
import { HowToSection as HowToSectionType } from "../../types/sections";

interface Props {
  section: HowToSectionType;
}

const HowToSection: React.FC<Props> = ({ section }) => {
  return (
    <div className="huon-steps">
      {section.items.map((item, index) => (
        <div className="huon-step" key={index}>
          <div className="huon-step-icon">
            {item.icon ?? index + 1}
          </div>
          <div className="huon-step-content">
            <p className="huon-step-title">{item.title}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default HowToSection;
