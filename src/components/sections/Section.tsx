import React from "react";
import { SectionConfig } from "../../types/sections";
import HowToSection from "./HowToSection.tsx";
import FormSection from "./FormSection.tsx";
import TextSection from "./TextSection.tsx";

interface Props {
  section: SectionConfig;
}

const Section: React.FC<Props> = ({ section }) => {
  const className = `huon-landingpage-section ${section.className ?? ""} ${
    section.alignment === "center" ? "centered" : ""
  }`;

  return (
    <section className={className} id={section.id}>
      {section.title && <h3>{section.title}</h3>}
      {section.subtitle && <p>{section.subtitle}</p>}

      {(() => {
        switch (section.template) {
          case "how-to":
            return <HowToSection section={section} />;
          case "form":
            return <FormSection section={section} />;
          case "text":
            return <TextSection section={section} />;
          default:
            return null;
        }
      })()}
    </section>
  );
};

export default Section;
