import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { safeImageUrl } from "./ui.js?v=20261206-v10-cpanel-repair-1";

const DEFAULT_GLOW = "#8b7bff";
const PALETTES = {
  aurora: ["#8b7bff", "#42c9e8"], ocean: ["#176b9b", "#37c7c1"],
  solar: ["#f2a24f", "#e96d43"], rose: ["#e879ad", "#9b69e7"],
  emerald: ["#168b72", "#83d6a5"], royal: ["#6548c7", "#c28cff"],
  ice: ["#66b8ed", "#d4f5ff"], inferno: ["#e45c47", "#f5a64c"],
};

export function ProfileCover({ person, className = "profile-cover", label = "ТВОЯТ ПРОФИЛ", loading = "lazy" }) {
  const candidate = typeof person?.banner === "string" ? person.banner : "";
  const source = candidate && safeImageUrl(candidate) ? safeImageUrl(candidate) : "";
  const palette = PALETTES[person?.palette] || PALETTES.aurora;
  const candidateGlow = typeof person?.glowColor === "string" ? person.glowColor : palette[0];
  const glow = /^#[0-9a-f]{6}$/i.test(candidateGlow) ? candidateGlow : DEFAULT_GLOW;
  return _jsxs("div", {
    className,
    style: { "--profile-glow": glow, "--profile-palette-a": palette[0], "--profile-palette-b": palette[1] },
    children: [
      source
        ? _jsxs(_Fragment, { children: [
            _jsx("img", { className: "profile-cover-image", src: source, alt: "", loading }),
            _jsx("img", { className: "profile-cover-reflection", src: source, alt: "", "aria-hidden": true, loading: "lazy" })
          ] })
        : _jsx("span", { className: "profile-cover-empty", children: label })
    ]
  });
}
