import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from "react";
import { Palette, Sparkles } from "lucide-react";
import { useWorkspace } from "./state.js?v=20261206-v10-cpanel-repair-1";

const PRESETS = ["#8b7bff", "#42c9e8", "#f06cae", "#f0a64f", "#5fc99a", "#5c8df4", "#d2a7ff"];
const validColor = (value) => typeof value === "string" && /^#[0-9a-f]{6}$/i.test(value);

export function ProfileGlowControl() {
  const { data, t, mutate, pending } = useWorkspace();
  const saved = validColor(data.me.glowColor) ? data.me.glowColor : PRESETS[0];
  const [value, setValue] = useState(saved);
  useEffect(() => setValue(saved), [saved]);
  const dirty = value.toLowerCase() !== saved.toLowerCase();
  const save = () => {
    if (!validColor(value) || !dirty || pending) return;
    void mutate({ type: "preferences", prefs: { profileGlow: value.toLowerCase() } }, ["Profile glow updated", "Цветът на профилното сияние е обновен"]);
  };
  return _jsxs("section", { className: "profile-glow-control panel", style: { "--profile-glow": value }, children: [
    _jsxs("div", { className: "profile-glow-copy", children: [
      _jsx("span", { className: "profile-glow-icon", children: _jsx(Sparkles, { size: 17 }) }),
      _jsxs("span", { children: [
        _jsx("strong", { children: t("Profile glow", "Сияние на корицата") }),
        _jsx("small", { children: t("Choose the light and reflection color used on your profile and settings preview.", "Избери цвета на светлината и отражението върху профила и визуализацията в настройките.") })
      ] })
    ] }),
    _jsxs("div", { className: "profile-glow-actions", children: [
      _jsxs("div", { className: "profile-glow-swatches", role: "group", "aria-label": t("Glow color presets", "Готови цветове за сиянието"), children: PRESETS.map((color) => _jsx("button", { type: "button", className: `profile-glow-swatch ${value.toLowerCase() === color ? "selected" : ""}`, style: { backgroundColor: color }, "aria-label": color, "aria-pressed": value.toLowerCase() === color, onClick: () => setValue(color) }, color)) }),
      _jsxs("label", { className: "profile-glow-custom", children: [
        _jsx(Palette, { size: 16 }),
        _jsx("span", { children: t("Custom", "Собствен") }),
        _jsx("input", { type: "color", value, onChange: (event) => setValue(event.target.value), "aria-label": t("Choose custom glow color", "Избери собствен цвят на сиянието") })
      ] }),
      _jsx("button", { type: "button", className: "button secondary small", disabled: pending || !dirty, onClick: save, children: t("Save color", "Запази цвета") })
    ] }),
    _jsx("div", { className: "profile-glow-preview", "aria-hidden": true })
  ] });
}
