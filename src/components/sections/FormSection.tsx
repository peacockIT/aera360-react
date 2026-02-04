import React from "react";
import { FormSection as FormSectionType } from "../../types/sections";

interface Props {
  section: FormSectionType;
}

const FormSection: React.FC<Props> = ({ section }) => {
  return (
    <div className="huon-section-form">
      <button className="huon-button primary">
        {section.ctaText}
      </button>

      {section.note && (
        <p className="huon-form-note">
          {section.note}
        </p>
      )}
    </div>
  );
};

export default FormSection;
