import React from "react";
import Hero from "../components/Hero.tsx";

import Sections from "../components/sections/Sections.tsx";
import { SectionConfig } from "../types/sections.tsx";
import { FaHeadphones, FaCouch, FaPlay } from "react-icons/fa";

import Logo from "../assets/logos/Huon_Pro.png";
import TeaserImage from "../assets/room-0-collection-6.jpg";
import TeaserImageOverlay from "../assets/sinewave-loop-1s-01.gif";

function Home() {
  const title = "Everyday Regulation";
  const title2 = "";
  const subtitle =
    "Four short audio tools designed to guide your nervous system through the day — from creative flow to deep rest.";
  const hero_cta = "Get for free";
  const hero_note = "Note";
  const max_width = "Note";

  const features = ["One system", "Four states", "Daily regulation"];

  const sections: SectionConfig[] = [
    {
      template: "how-to",
      title: "How it works",
      alignment: "center",
      items: [
        { title: "Put on headphones", icon: <FaHeadphones /> },
        { title: "Sit or lie down comfortably", icon: <FaCouch /> },
        { title: "Press play and let the sound do the work", icon: <FaPlay /> },
      ],
      class: "dark v4",
    },
    {
      template: "form",
      ctaText: "Get the 10-minute audio reset",
      note: "Free · Instant access",
    },
    {
      template: "text",
      title: "What this is",
      html: "<p>This is a short nervous system reset.</p>",
    },
  ];

  return (
    <>
      <Hero
        teaser_image={TeaserImage}
        teaser_image_overlay={TeaserImageOverlay}
        logo={Logo}
        title={title}
        title2={title2}
        subtitle={subtitle}
        hero_cta={hero_cta}
        hero_note={hero_note}
        features={features}
        max_width={max_width}
        theme_mode="dark-theme"
      />
      <Sections sections={sections} />
    </>
  );
}

export default Home;
