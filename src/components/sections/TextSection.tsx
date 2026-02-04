import React from "react";
import { TextSection as TextSectionType } from "../../types/sections";

interface Props {
  section: TextSectionType;
}

const TextSection: React.FC<Props> = ({ section }) => {
  return (
    <div className="huon-section-text">
      {/* HTML bewusst erlaubt, da es aus Content / CMS kommt */}
      <div
        className="huon-section-html"
        dangerouslySetInnerHTML={{ __html: section.html }}
      />
    </div>
  );
};

export default TextSection;
