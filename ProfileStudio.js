import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { Award, Lock } from "lucide-react";
import { useWorkspace } from "./state.js?v=20261206-v10-cpanel-repair-1";
import { FX, fxClass } from "./progress.js?v=20261206-v10-cpanel-repair-1";
import { ProfileCosmetics } from "./ProfileCosmetics.js?v=20261206-v10-cpanel-repair-1";
const rarityColor = { common: "#94a3b8", uncommon: "#4ade80", rare: "#22d3ee", epic: "#a78bfa", legendary: "#fbbf24", mythic: "#f472b6", ascended: "#f8fafc" };
const rarityNames = { common: ["Common", "Обикновен"], uncommon: ["Uncommon", "Необичаен"], rare: ["Rare", "Рядък"], epic: ["Epic", "Епичен"], legendary: ["Legendary", "Легендарен"], mythic: ["Mythic", "Митичен"], ascended: ["Ascended", "Възнесен"] };
export function ProfileStudio() {
  const { t, data, mutate, pending } = useWorkspace();
  const me = data.me;
  const pr = me.progress ?? { xp: 0, level: 1, floor: 0, next: 50 };
  const pct = Math.min(100, Math.round(((pr.xp - pr.floor) / Math.max(1, pr.next - pr.floor)) * 100));
  const badges = data.achievements?.badges ?? [];
  const earned = badges.filter((b) => b.earned);
  const admin = data.me.role === "admin";
  const owned = new Set(data.me.owned || []);
  const set = (id) => void mutate({ type: "profile", fields: { nameFx: id } }, ["Name effect updated", "Ефектът е обновен"]);
  return _jsxs(_Fragment, { children: [
    _jsxs("section", { className: "studio profile-studio-main", "aria-label": "Profile Studio", children: [
      _jsxs("header", { children: [_jsx("strong", { children: t("Profile Studio", "Студио за профил") }), _jsxs("span", { className: "studio-level", children: [t("Level", "Ниво"), " ", pr.level] })] }),
      _jsx("div", { className: "studio-bar", role: "progressbar", "aria-valuemin": 0, "aria-valuemax": 100, "aria-valuenow": pct, children: _jsx("i", { style: { width: pct + "%" } }) }),
      _jsxs("small", { children: [pr.xp, " / ", pr.next, " XP · ", t("earned by real activity across AUREON", "печели се чрез реална активност в AUREON")] }),
      _jsxs("div", { className: "studio-grid", children: [
        _jsx("button", { type: "button", disabled: pending || !me.fx, "aria-pressed": !me.fx, onClick: () => set(""), children: t("None", "Без") }),
        FX.map(([id, label, min]) => { const locked = !admin && pr.level < min && !owned.has(`textfx-${id}`); return _jsxs("button", { type: "button", disabled: pending || locked, "aria-pressed": me.fx === id, onClick: () => set(id), title: locked ? `${t("Level", "Ниво")} ${min}` : label, children: [_jsx("span", { className: fxClass(id), children: me.name }), _jsx("em", { children: locked ? _jsxs(_Fragment, { children: [_jsx(Lock, { size: 11 }), " ", min] }) : label })] }, id); })
      ] })
    ] }),
    _jsx(ProfileCosmetics, {}),
    _jsxs("section", { className: "studio", "aria-labelledby": "badges-title", children: [
      _jsxs("header", { children: [_jsx("strong", { id: "badges-title", children: t("Achievements", "Постижения") }), _jsxs("span", { className: "muted", children: [earned.length, " / ", badges.length] })] }),
      _jsx("div", { className: "badge-grid", children: badges.map((b) => { const [rarityEn, rarityBg] = rarityNames[b.rarity] ?? rarityNames.common; const ratio = Math.min(100, Math.round((b.progress / Math.max(1, b.threshold)) * 100)); return _jsxs("article", { className: `badge-tile rarity-${b.rarity}`, "data-locked": b.earned ? undefined : "", style: { borderColor: rarityColor[b.rarity] ?? rarityColor.common }, children: [_jsxs("span", { style: { color: rarityColor[b.rarity] ?? rarityColor.common, fontSize: ".75rem", fontWeight: 700 }, children: [_jsx(Award, { size: 12 }), " ", t(rarityEn, rarityBg)] }), _jsx("strong", { children: t(b.title) }), _jsx("small", { children: t(b.description) }), _jsx("div", { className: "studio-bar", role: "progressbar", "aria-valuemin": 0, "aria-valuemax": 100, "aria-valuenow": ratio, "aria-label": t(b.title), children: _jsx("i", { style: { width: `${ratio}%` } }) }), _jsx("small", { className: "muted", children: b.earned ? t("Earned", "Спечелена") : `${Math.min(b.progress, b.threshold)} / ${b.threshold}` })] }, b.id); }) })
    ] })
  ] });
}
