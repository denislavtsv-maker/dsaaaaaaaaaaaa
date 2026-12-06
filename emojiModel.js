import { EMOJI, TONE_BASES } from "./emojiData.js?v=20261206-v10-cpanel-repair-1";
export const SKIN_TONES = ["", "\u{1F3FB}", "\u{1F3FC}", "\u{1F3FD}", "\u{1F3FE}", "\u{1F3FF}"];
const TONE_SET = new Set(TONE_BASES);
const VS16 = "\uFE0F";
export function toneBase(ch) {
    const cps = Array.from(ch.split(VS16).join(""));
    if (cps.length !== 1)
        return null;
    const cp = cps[0].codePointAt(0);
    return TONE_SET.has(cp) ? cp : null;
}
export function applyTone(ch, tone) {
    const base = toneBase(ch);
    if (base === null || tone <= 0 || tone >= SKIN_TONES.length)
        return ch;
    return String.fromCodePoint(base) + SKIN_TONES[tone];
}
export function isFlag(ch) {
    return /^[\u{1F1E6}-\u{1F1FF}]{2}$/u.test(ch);
}
export function flagName(ch, lang) {
    if (!isFlag(ch))
        return undefined;
    const code = String.fromCharCode(...Array.from(ch).map((c) => c.codePointAt(0) - 0x1f1e6 + 65));
    try {
        const name = new Intl.DisplayNames([lang], { type: "region" }).of(code);
        return name && name !== code ? name : undefined;
    }
    catch {
        return undefined;
    }
}
export const BASE = EMOJI.map(([cat, ch, name, keywords]) => ({ cat, ch, name, keywords }));
export const TONAL = BASE.filter((e) => toneBase(e.ch) !== null);
export function usableCount() {
    return BASE.length + TONAL.length * (SKIN_TONES.length - 1);
}
export function search(query, limit = 400) {
    const tokens = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
    if (!tokens.length)
        return [];
    const out = [];
    for (const e of BASE) {
        const hay = `${e.name} ${e.keywords}`.toLowerCase();
        if (tokens.every((t) => hay.includes(t))) {
            out.push(e);
            if (out.length >= limit)
                break;
        }
    }
    return out;
}
