import React from "react";
import { SectionConfig } from "../../types/sections";
import Section from "./Section.tsx";

interface Props {
  sections: SectionConfig[];
}

const Sections: React.FC<Props> = ({ sections }) => {
  return (
    <>
      <main className="huon huon-content-container">
        <div className="huon-landingpage-container">
          {sections
            .filter((section) => section.active !== false)
            .map((section, index) => (
              <Section key={section.id ?? index} section={section} />
            ))}
        </div>
      </main>
    </>
  );
};

export default Sections;
