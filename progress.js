export const FX = [
    ["signature", "Signature", 1], ["aurora", "Aurora", 1], ["neon", "Neon Pulse", 2], ["cyber", "Cyber Glow", 2],
    ["ice", "Ice Crystal", 3], ["prestige", "Minimal Prestige", 3], ["cosmic", "Cosmic Gradient", 4], ["chrome", "Silver Chrome", 4],
    ["solar", "Solar Flare", 5], ["liquid", "Liquid Metal", 6], ["holo", "Holographic", 7], ["matter", "Dark Matter", 8],
    ["plasma", "Electric Plasma", 10], ["gold", "Royal Gold", 12], ["glitch", "Digital Glitch", 15],
    ["flare", "Solar Flare", 5], ["spectrum", "Spectrum Shift", 7], ["hologram", "Hologram Prime", 8],
    ["inferno", "Inferno Script", 10], ["void", "Void Matter", 12], ["quantum", "Quantum Pulse", 14],
    ["aether", "Aether Bloom", 6], ["celestial", "Celestial Type", 12], ["electric", "Electric Arc", 6],
    ["matrix", "Matrix Signal", 9], ["prismwave", "Prismwave", 8],
];
export const fxClass = (fx) => (fx && /^[a-z]{3,12}$/.test(fx) ? "fx-" + fx : undefined);
