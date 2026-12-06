import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { Check, Crown, Gem, LockKeyhole, Palette, Sparkles } from "lucide-react";
import { Link } from "react-router";
import { useWorkspace } from "./state.js?v=20261206-v10-cpanel-repair-1";

const PALETTE_COLORS = {
  aurora: ["#8b7bff", "#42c9e8"],
  ocean: ["#176b9b", "#37c7c1"],
  solar: ["#f2a24f", "#e96d43"],
  rose: ["#e879ad", "#9b69e7"],
  emerald: ["#168b72", "#83d6a5"],
  royal: ["#6548c7", "#c28cff"],
  ice: ["#66b8ed", "#d4f5ff"],
  inferno: ["#e45c47", "#f5a64c"],
};

export function ProfileCosmetics() {
  const { data, t, mutate, pending } = useWorkspace();
  const owned = new Set(data.me.owned || []);
  const admin = data.me.role === "admin";
  const items = data.store?.items || [];
  const frames = items.filter((item) => item.id.startsWith("frame-"));
  const palettes = items.filter((item) => item.id.startsWith("palette-"));
  const cosmeticCount = [...owned].filter((sku) => /^(frame|palette|textfx)-/.test(sku)).length;
  const currentFrame = data.me.avatarFrame || data.me.equipped || "";
  const currentPalette = data.me.palette || "aurora";

  const choose = (field, value) => {
    if (pending) return;
    void mutate({ type: "profileCosmetics", field, value }, [
      "Profile appearance updated",
      "Външният вид на профила е обновен",
    ]);
  };

  const itemCard = (item, kind) => {
    const value = item.id.slice(kind === "frame" ? 6 : 8);
    const isOwned = admin || owned.has(item.id);
    const selected = kind === "frame" ? currentFrame === value : currentPalette === value;
    const colors = PALETTE_COLORS[value] || PALETTE_COLORS.aurora;
    return _jsxs("button", {
      type: "button",
      className: `cosmetic-choice ${selected ? "is-selected" : ""} ${!isOwned ? "is-locked" : ""}`,
      disabled: pending || !isOwned,
      "aria-pressed": selected,
      onClick: () => choose(kind, value),
      children: [
        kind === "frame"
          ? _jsx("span", { className: `cosmetic-frame-preview frame-${value}`, children: _jsx("span", { children: data.me.initials || "A" }) })
          : _jsx("span", { className: "cosmetic-palette-preview", style: { "--palette-a": colors[0], "--palette-b": colors[1] }, children: _jsx("i", {}) }),
        _jsxs("span", { className: "cosmetic-choice-copy", children: [
          _jsx("strong", { children: t(item.title) }),
          _jsx("small", { children: selected ? t("Currently equipped", "Поставено") : isOwned ? t("Available in your inventory", "Налично в инвентара") : `${t("Unlock in Store", "Отключи от магазина")} · ${item.price} ◈` }),
        ] }),
        _jsx("span", { className: `cosmetic-choice-state ${selected ? "selected" : ""}`, children: selected ? _jsx(Check, { size: 15 }) : isOwned ? _jsx(Gem, { size: 14 }) : _jsx(LockKeyhole, { size: 14 }) }),
      ]
    }, item.id);
  };

  return _jsxs("section", {
    className: "cosmetic-studio panel",
    "aria-labelledby": "cosmetic-studio-title",
    children: [
      _jsxs("header", { className: "cosmetic-studio-head", children: [
        _jsxs("div", { children: [
          _jsxs("span", { className: "cosmetic-kicker", children: [_jsx(Sparkles, { size: 14 }), " AUREON / IDENTITY LAB"] }),
          _jsx("h3", { id: "cosmetic-studio-title", children: t("Avatar & profile cosmetics", "Рамки и профилна идентичност") }),
          _jsx("p", { children: t("Build a signature look with collectible frames and coordinated color palettes.", "Създай собствен стил с колекционерски рамки и съчетани цветови палитри.") }),
        ] }),
        _jsxs("span", { className: `cosmetic-inventory-count ${admin ? "is-admin" : ""}`, children: [admin ? _jsx(Crown, { size: 14 }) : _jsx(Gem, { size: 14 }), admin ? t("Administrator · all unlocked", "Администратор · всичко отключено") : `${cosmeticCount} ${t("cosmetics owned", "козметики в инвентара")}`] }),
      ] }),
      _jsxs("div", { className: "cosmetic-group", children: [
        _jsxs("div", { className: "cosmetic-group-head", children: [_jsx("h4", { children: t("Avatar frames", "Рамки за аватар") }), _jsx(Link, { to: "/store", children: t("Open inventory", "Отвори магазина") })] }),
        _jsxs("div", { className: "cosmetic-option-grid", children: [
          _jsx("button", { type: "button", className: `cosmetic-choice cosmetic-none ${!currentFrame ? "is-selected" : ""}`, disabled: pending || !currentFrame, onClick: () => choose("frame", ""), children: [_jsx("span", { className: "cosmetic-frame-preview", children: _jsx("span", { children: data.me.initials || "A" }) }), _jsxs("span", { className: "cosmetic-choice-copy", children: [_jsx("strong", { children: t("No frame", "Без рамка") }), _jsx("small", { children: t("Clean original avatar", "Оригинален изчистен аватар") })] }), currentFrame ? _jsx("span", { className: "cosmetic-choice-state", children: _jsx(Check, { size: 15 }) }) : null] }),
          frames.map((item) => itemCard(item, "frame")),
        ] }),
      ] }),
      _jsxs("div", { className: "cosmetic-group", children: [
        _jsxs("div", { className: "cosmetic-group-head", children: [_jsx("h4", { children: t("Profile color palettes", "Цветови палитри за профила") }), _jsx("span", { className: "cosmetic-current-palette", children: currentPalette.toUpperCase() })] }),
        _jsxs("div", { className: "cosmetic-option-grid cosmetic-palette-grid", children: [
          palettes.map((item) => itemCard(item, "palette")),
        ] }),
      ] }),
      _jsxs("footer", { className: "cosmetic-studio-foot", children: [
        _jsx(Palette, { size: 15 }),
        _jsx("span", { children: admin ? t("Your administrator role unlocks every cosmetic item automatically. No purchase or XP grind is required.", "Администраторската ти роля отключва автоматично всички козметични предмети. Не са нужни покупки или XP.") : t("Unlock additional frames and palettes in the AUREON Store. Equipped items are saved to your profile.", "Отключи още рамки и палитри в магазина на AUREON. Поставените предмети се запазват в профила ти.") }),
        !admin && _jsx(Link, { to: "/store", children: t("Browse Store", "Разгледай магазина") }),
      ] }),
    ]
  });
}
