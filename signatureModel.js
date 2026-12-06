export const RARITY_ORDER = ["common", "uncommon", "rare", "epic", "legendary", "mythic", "ascended"];
export const rarityRank = (r) => RARITY_ORDER.indexOf(r);
export function toMs(value) {
    if (typeof value !== "string")
        return null;
    const ms = Date.parse(value);
    return Number.isFinite(ms) ? ms : null;
}
export function earnedBadges(achievements) {
    const out = [];
    for (const b of achievements.badges) {
        if (b.earned && typeof b.earnedAt === "string" && toMs(b.earnedAt) !== null) {
            out.push({ id: b.id, rarity: b.rarity, title: b.title, earnedAt: b.earnedAt });
        }
    }
    return out;
}
export function highestRarity(badges) {
    let best = null;
    for (const b of badges)
        if (best === null || rarityRank(b.rarity) > rarityRank(best))
            best = b.rarity;
    return best;
}
export function aureonCode(userId) {
    const hex = userId.toLowerCase().replace(/[^0-9a-f]/g, "").padEnd(8, "0");
    return `AU-${hex.slice(0, 4)}-${hex.slice(4, 8)}`.toUpperCase();
}
const clip = (s, n = 140) => (s.length > n ? `${s.slice(0, n - 1).trimEnd()}…` : s);
const clipLabel = (l) => (typeof l === "string" ? clip(l) : [clip(l[0]), clip(l[1])]);
export function buildTimeline(me, posts, badges, limit = 60) {
    const items = [];
    for (const p of posts) {
        if (p.user !== me)
            continue;
        const at = toMs(p.time);
        if (at === null)
            continue;
        items.push({ key: `post-${p.id}`, at, kind: "post", text: clipLabel(p.body) });
    }
    for (const b of badges) {
        const at = toMs(b.earnedAt);
        if (at === null)
            continue;
        items.push({ key: `badge-${b.id}`, at, kind: "badge", text: b.title, rarity: b.rarity });
    }
    return items.sort((a, b) => b.at - a.at).slice(0, limit);
}
export const DAY_PARTS = 4;
export function rhythm(times) {
    const cells = Array.from({ length: 7 }, () => Array(DAY_PARTS).fill(0));
    let max = 0;
    let total = 0;
    for (const at of times) {
        const d = new Date(at);
        const row = (d.getDay() + 6) % 7;
        const col = Math.min(DAY_PARTS - 1, Math.floor(d.getHours() / 6));
        cells[row][col] += 1;
        max = Math.max(max, cells[row][col]);
        total += 1;
    }
    return { cells, max, total };
}
export const heatLevel = (value, max) => (value <= 0 || max <= 0 ? 0 : Math.min(4, Math.ceil((value / max) * 4)));
export function dayKey(ms) {
    const d = new Date(ms);
    return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();
}
function shiftDay(key, days) {
    const y = Math.floor(key / 10000);
    const m = Math.floor(key / 100) % 100;
    const d = key % 100;
    return dayKey(new Date(y, m - 1, d + days).getTime());
}
export function streaks(times, now) {
    const days = new Set(times.map(dayKey));
    const today = dayKey(now);
    const activeToday = days.has(today);
    let cursor = activeToday ? today : shiftDay(today, -1);
    let current = 0;
    while (days.has(cursor)) {
        current += 1;
        cursor = shiftDay(cursor, -1);
    }
    let longest = 0;
    let run = 0;
    let prev = null;
    for (const k of [...days].sort((a, b) => a - b)) {
        run = prev !== null && shiftDay(prev, 1) === k ? run + 1 : 1;
        longest = Math.max(longest, run);
        prev = k;
    }
    return { current, longest, activeToday };
}
export function constellation(badges, width = 240, height = 180) {
    const golden = Math.PI * (3 - Math.sqrt(5));
    const cx = width / 2;
    const cy = height / 2;
    const maxR = Math.min(width, height) / 2 - 16;
    const n = Math.max(badges.length, 1);
    const stars = badges.map((b, i) => {
        const r = 12 + (maxR - 12) * Math.sqrt((i + 1) / n);
        const a = i * golden;
        return {
            id: b.id,
            x: Math.round((cx + r * Math.cos(a)) * 10) / 10,
            y: Math.round((cy + r * Math.sin(a)) * 10) / 10,
            rarity: b.rarity,
            earned: b.earned,
            progress: b.progress,
            threshold: b.threshold,
        };
    });
    const lit = stars.filter((s) => s.earned);
    const path = lit.map((s) => `${s.x},${s.y}`).join(" ");
    return { stars, path };
}
