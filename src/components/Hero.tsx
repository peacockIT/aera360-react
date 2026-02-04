import React from "react";

interface Props {
  teaser_image: string;
  teaser_image_overlay: string;
  logo: string;
  theme_mode: string;
  title: string;
  title2: string;
  subtitle: string;
  hero_cta: string;
  hero_note: string;
  features: string[];
  max_width: string;
}

function Hero(props: Props) {

  return (
    <div className={"huon-landingpage-hero " + props.theme_mode}>
      <div className="landing-hero-media"></div>
      <div className="landing-hero-content">
        <div className="landing-hero-section">
          <div className="landing-hero-inner">
            <div
              className="landing-hero-image-wrapper"
              style={{ maxWidth: props.max_width + "px" }}
            >
              <img
                className="landing-hero-teaser-image"
                src={props.teaser_image}
                alt="Hero Image"
                loading="eager"
              />
              <img
                className="landing-hero-image-overlay overlay-bottom-center"
                src={props.teaser_image_overlay}
                alt="Overlay Icon"
                loading="eager"
              />
            </div>
            <div className="landing-hero-text">
              <img className="landing-hero-logo" src={props.logo} />
              <h1 className="landing-hero-title fade-in">{props.title}</h1>
              <h2 className="landing-hero-title2 fade-in delay-1">{props.title2}</h2>
              <p className="landing-hero-subtitle fade-in delay-2">{props.subtitle}</p>
              <button className="landing-hero-cta-button fade-in delay-4">
                <span className="scroll-text">{props.hero_cta}</span>
                <span className="scroll-arrow">↓</span>
              </button>
              <p className="landing-hero-note fade-in delay-5">{props.hero_note}</p>
              <ul className="landing-hero-features fade-in delay-3">
                {props.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Hero;
