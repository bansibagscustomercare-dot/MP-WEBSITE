import React from "react";
import { SITE } from "../data/site";

export const Logo = ({ height = 44, withText = true }) => {
  return (
    <div className="flex items-center gap-3" data-testid="mp-logo">
      <img
        src="/logo.png"
        alt="MP Industries logo"
        style={{ height, width: "auto", objectFit: "contain", display: "block" }}
      />
      {withText && (
        <div
          className="leading-none hidden sm:block"
          style={{
            fontFamily: "Barlow, sans-serif",
            fontSize: 11,
            fontWeight: 700,
            textTransform: "uppercase",
            letterSpacing: "0.16em",
            color: "#3D3D3D",
          }}
        >
          Concrete Mixer Parts
        </div>
      )}
    </div>
  );
};

// "Part of Metro Engineering" — links to the Metro website
export const MetroBadge = ({ height = 44 }) => (
  <a
    href={SITE.metroUrl}
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Metro Engineering website (opens in a new tab)"
    className="flex items-stretch gap-3"
    data-testid="metro-logo"
  >
    <span className="block w-px bg-[#D3D8DD]" aria-hidden="true" />
    <span className="flex flex-col justify-center gap-1">
      <span
        className="leading-none"
        style={{ fontFamily: "Barlow, sans-serif", fontSize: 9, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.14em", color: "#6B7280" }}
      >
        Part of
      </span>
      <img src="/metro-logo.webp" alt="Metro Engineering" style={{ height: Math.round(height * 0.7), width: "auto", display: "block" }} />
    </span>
  </a>
);

export default Logo;
