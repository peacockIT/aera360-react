export type SectionTemplate =
  | "text"
  | "how-to"
  | "form";

export interface BaseSection {
  id?: string;
  template: SectionTemplate;
  title?: string;
  subtitle?: string;
  alignment?: "left" | "center";
  className?: string;
  active?: boolean;
}

export interface HowToItem {
  title: string;
  icon?: React.ReactNode;
}

export interface HowToSection extends BaseSection {
  template: "how-to";
  items: HowToItem[];
}

export interface TextSection extends BaseSection {
  template: "text";
  html: string;
}

export interface FormSection extends BaseSection {
  template: "form";
  ctaText: string;
  note?: string;
}

export type SectionConfig =
  | HowToSection
  | TextSection
  | FormSection;
