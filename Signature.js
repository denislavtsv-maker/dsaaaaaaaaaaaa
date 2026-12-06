import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useMemo } from "react";
import { useWorkspace } from "./state.js?v=20261206-v10-cpanel-repair-1";
import { DAY_PARTS, aureonCode, buildTimeline, constellation, earnedBadges, heatLevel, highestRarity, rhythm, streaks, toMs, } from "./signatureModel.js?v=20261206-v10-cpanel-repair-1";
const RARITY_NAMES = {
    common: ["Common", "Обикновена"],
    uncommon: ["Uncommon", "Необикновена"],
    rare: ["Rare", "Рядка"],
    epic: ["Epic", "Епична"],
    legendary: ["Legendary", "Легендарна"],
    mythic: ["Mythic", "Митична"],
    ascended: ["Ascended", "Възнесена"],
};
const DAYS = [["Mon", "Пон"], ["Tue", "Вт"], ["Wed", "Ср"], ["Thu", "Чет"], ["Fri", "Пет"], ["Sat", "Съб"], ["Sun", "Нед"]];
const PARTS = [["Night", "Нощ"], ["Morning", "Сутрин"], ["Afternoon", "Следобед"], ["Evening", "Вечер"]];
export function SignatureSuite() {
    const { data, t, lang } = useWorkspace();
    const me = data.me;
    const earned = useMemo(() => earnedBadges(data.achievements), [data.achievements]);
    const times = useMemo(() => data.posts.filter((p) => p.user === me.id).map((p) => toMs(p.time)).filter((v) => v !== null), [data.posts, me.id]);
    const timeline = useMemo(() => buildTimeline(me.id, data.posts, earned), [data.posts, me.id, earned]);
    return (_jsxs("section", { className: "signature", "aria-labelledby": "signature-title", children: [_jsx("h2", { id: "signature-title", className: "sig-sr", children: t(["AUREON signature", "AUREON подпис"]) }), _jsx(IdCard, { me: me, earned: earned, achievements: data.achievements }), _jsxs("div", { className: "signature-grid", children: [_jsx(Constellation, { achievements: data.achievements }), _jsx(Rhythm, { times: times })] }), _jsx(Timeline, { items: timeline, lang: lang })] }));
}
function IdCard({ me, earned, achievements }) {
    const { t } = useWorkspace();
    const top = highestRarity(earned);
    const prog = me.progress;
    const pct = prog && prog.next > prog.floor
        ? Math.max(0, Math.min(100, Math.round(((prog.xp - prog.floor) / (prog.next - prog.floor)) * 100)))
        : 0;
    return (_jsxs("article", { className: `panel signature-id tier-${top ?? "none"}`, children: [_jsxs("header", { className: "sig-id-head", children: [_jsx("span", { className: "sig-kicker", children: "AUREON ID" }), _jsx("span", { className: "sig-code", children: aureonCode(me.id) })] }), _jsxs("div", { className: "sig-id-body", children: [_jsx("span", { className: "sig-initials", "aria-hidden": "true", children: me.initials }), _jsxs("div", { children: [_jsx("h3", { className: "sig-id-name", children: me.name }), _jsxs("p", { className: "muted", children: ["@", me.handle] })] })] }), _jsxs("dl", { className: "sig-stats", children: [_jsxs("div", { children: [_jsx("dt", { children: t(["Level", "Ниво"]) }), _jsx("dd", { children: prog?.level ?? 1 })] }), _jsxs("div", { children: [_jsx("dt", { children: t(["Badges", "Значки"]) }), _jsxs("dd", { children: [earned.length, "/", achievements.badges.length] })] }), _jsxs("div", { children: [_jsx("dt", { children: t(["Top rarity", "Най-висока рядкост"]) }), _jsx("dd", { children: top ? t(RARITY_NAMES[top]) : "—" })] })] }), _jsx("div", { className: "sig-xp", role: "progressbar", "aria-valuemin": 0, "aria-valuemax": 100, "aria-valuenow": pct, "aria-label": t(["Progress to next level", "Напредък към следващото ниво"]), children: _jsx("span", { style: { width: `${pct}%` } }) })] }));
}
function Constellation({ achievements }) {
    const { t } = useWorkspace();
    const map = useMemo(() => constellation(achievements.badges), [achievements.badges]);
    const lit = map.stars.filter((s) => s.earned).length;
    const titles = useMemo(() => new Map(achievements.badges.map((b) => [b.id, b])), [achievements.badges]);
    return (_jsxs("article", { className: "panel signature-constellation", children: [_jsx("h3", { children: t(["Achievement constellation", "Съзвездие от постижения"]) }), _jsxs("p", { className: "muted", children: [lit, "/", achievements.badges.length, " ", t(["stars lit", "звезди светят"])] }), _jsxs("svg", { className: "sig-sky", viewBox: "0 0 240 180", role: "img", "aria-label": t(["Achievement map", "Карта на постиженията"]), children: [map.path && _jsx("polyline", { className: "sig-line", points: map.path }), map.stars.map((s) => {
                        const b = titles.get(s.id);
                        return (_jsxs("g", { className: `sig-star rarity-${s.rarity} ${s.earned ? "lit" : "dim"}`, transform: `translate(${s.x} ${s.y})`, children: [_jsx("circle", { r: s.earned ? 4.5 : 2.6 }), _jsx("title", { children: b ? `${t(b.title)} · ${s.earned ? t(["earned", "получена"]) : `${s.progress}/${s.threshold}`}` : s.id })] }, s.id));
                    })] }), _jsx("ul", { className: "sig-sr", children: map.stars.map((s) => {
                    const b = titles.get(s.id);
                    return _jsxs("li", { children: [b ? t(b.title) : s.id, ": ", s.earned ? t(["earned", "получена"]) : `${s.progress}/${s.threshold}`] }, s.id);
                }) })] }));
}
function Rhythm({ times }) {
    const { t } = useWorkspace();
    const grid = useMemo(() => rhythm(times), [times]);
    const s = streaks(times, Date.now());
    return (_jsxs("article", { className: "panel signature-rhythm", children: [_jsx("h3", { children: t(["Publishing rhythm", "Ритъм на публикуване"]) }), _jsx("p", { className: "muted", children: t([
                    "Based on your published posts. Times follow this device's clock.",
                    "Въз основа на публикациите ти. Времето следва часовника на това устройство.",
                ]) }), _jsxs("dl", { className: "sig-streaks", children: [_jsxs("div", { children: [_jsx("dt", { children: t(["Current streak", "Текуща серия"]) }), _jsxs("dd", { children: [s.current, " ", t(["days", "дни"])] })] }), _jsxs("div", { children: [_jsx("dt", { children: t(["Longest streak", "Най-дълга серия"]) }), _jsxs("dd", { children: [s.longest, " ", t(["days", "дни"])] })] })] }), grid.total === 0 ? (_jsx("p", { className: "muted", children: t(["Publish a post to see your rhythm.", "Публикувай, за да видиш ритъма си."]) })) : (_jsxs("table", { className: "rhythm-grid", children: [_jsx("caption", { className: "sig-sr", children: t(["Posts by weekday and time of day", "Публикации по ден и време"]) }), _jsx("thead", { children: _jsxs("tr", { children: [_jsx("th", { scope: "col", children: _jsx("span", { className: "sig-sr", children: t(["Day", "Ден"]) }) }), PARTS.slice(0, DAY_PARTS).map((p) => _jsx("th", { scope: "col", children: t(p) }, p[0]))] }) }), _jsx("tbody", { children: grid.cells.map((row, d) => (_jsxs("tr", { children: [_jsx("th", { scope: "row", children: t(DAYS[d]) }), row.map((v, p) => (_jsx("td", { "data-level": heatLevel(v, grid.max), title: String(v), children: v || "" }, p)))] }, DAYS[d][0]))) })] }))] }));
}
const RARITY_BADGE = (r) => RARITY_NAMES[r];
function Timeline({ items, lang }) {
    const { t } = useWorkspace();
    const fmt = useMemo(() => new Intl.DateTimeFormat(lang, { dateStyle: "medium", timeStyle: "short" }), [lang]);
    return (_jsxs("article", { className: "panel signature-timeline", children: [_jsx("h3", { children: t(["Memory timeline", "Времева линия"]) }), items.length === 0 ? (_jsx("p", { className: "muted", children: t([
                    "Publish something or earn a badge to start your timeline.",
                    "Публикувай или спечели значка, за да започне линията ти.",
                ]) })) : (_jsx("ol", { className: "sig-timeline", children: items.map((item) => (_jsxs("li", { className: `sig-tl sig-tl-${item.kind}`, children: [_jsx("time", { dateTime: new Date(item.at).toISOString(), children: fmt.format(item.at) }), _jsx("p", { children: t(item.text) }), item.kind === "badge" && item.rarity && (_jsx("span", { className: `sig-tag rarity-${item.rarity}`, children: t(RARITY_BADGE(item.rarity)) }))] }, item.key))) }))] }));
}
