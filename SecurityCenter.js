import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { Download, KeyRound, LogOut, Shield, ShieldCheck, UserX, Volume2, VolumeX } from "lucide-react";
import { useWorkspace } from "./state.js?v=20261206-v10-cpanel-repair-1";
import { demoMode, sendAction } from "./api.js?v=20261206-v10-cpanel-repair-1";
const label = (ua) => {
    const b = /(Edg|OPR|Firefox|Chrome|Safari)/.exec(ua)?.[1] ?? "Browser";
    const o = /(Windows|Android|iPhone|iPad|Mac OS X|Linux)/.exec(ua)?.[1] ?? "";
    return `${b === "Edg" ? "Edge" : b === "OPR" ? "Opera" : b}${o ? " · " + o.replace(" OS X", "") : ""}`;
};
function PasswordForm() {
    const { t, mutate, pending } = useWorkspace();
    const [current, setCurrent] = useState("");
    const [next, setNext] = useState("");
    const [again, setAgain] = useState("");
    const ready = current.length > 0 && next.length >= 12 && next === again;
    return (_jsxs("form", { className: "sec-form", onSubmit: async (e) => {
            e.preventDefault();
            if (!ready)
                return;
            if (await mutate({ type: "changePassword", target: current, text: next }, ["Password changed", "Паролата е сменена"])) {
                setCurrent("");
                setNext("");
                setAgain("");
            }
        }, children: [_jsxs("label", { children: [t("Current password", "Текуща парола"), _jsx("input", { type: "password", autoComplete: "current-password", value: current, onChange: (e) => setCurrent(e.target.value) })] }), _jsxs("label", { children: [t("New password (at least 12 characters)", "Нова парола (поне 12 символа)"), _jsx("input", { type: "password", autoComplete: "new-password", value: next, onChange: (e) => setNext(e.target.value) })] }), _jsxs("label", { children: [t("Repeat new password", "Повтори новата парола"), _jsx("input", { type: "password", autoComplete: "new-password", value: again, onChange: (e) => setAgain(e.target.value) })] }), again.length > 0 && again !== next && _jsx("small", { role: "alert", children: t("The passwords do not match.", "Паролите не съвпадат.") }), _jsx("div", { className: "sec-actions", children: _jsx("button", { className: "button primary", type: "submit", disabled: pending || !ready, children: t("Change password", "Смени паролата") }) }), _jsx("small", { className: "muted", children: t("Changing your password signs out your other devices.", "Смяната на паролата изключва другите ти устройства.") })] }));
}
export function SecurityCenter() {
    const { t, data, mutate, pending, lang } = useWorkspace();
    const sec = data.security;
    const list = sec?.sessions ?? [];
    const active = list.filter((s) => !s.revoked);
    const muted = sec?.muted ?? [];
    const blocked = Object.entries(data.relationships)
        .filter(([, status]) => status === "blocked")
        .map(([id]) => id);
    const nameOf = (id) => data.people.find((p) => p.id === id)?.name ?? t("Member", "Член");
    const candidates = data.people.filter((p) => !muted.includes(p.id) && !blocked.includes(p.id));
    const [pick, setPick] = useState("");
    const when = (iso) => new Date(iso).toLocaleString(lang);
    const signOutEverywhere = async () => {
        if (demoMode) {
            await mutate({ type: "revokeOthers" }, ["Other devices signed out", "Другите устройства са изключени"]);
            return;
        }
        if (!window.confirm(t("Sign out of every device, including this one?", "Изход от всички устройства, включително от това?")))
            return;
        try {
            await sendAction({ type: "revokeAll" });
            window.location.reload();
        }
        catch {
            window.alert(t("Could not sign out. Try again.", "Не успяхме да излезем. Опитай пак."));
        }
    };
    return (_jsxs("section", { className: "studio", "aria-label": "Security Center", children: [_jsxs("header", { children: [_jsxs("strong", { children: [_jsx(ShieldCheck, { size: 16, style: { verticalAlign: "-3px" } }), " ", t("Security Center", "Център за сигурност")] }), _jsxs("span", { children: [active.length, " ", t("active devices", "активни устройства")] })] }), _jsx("h3", { className: "sec-h", children: t("Devices", "Устройства") }), list.length === 0 && (_jsx("small", { children: t("Device history appears after your next sign-in.", "Историята на устройствата се появява след следващия вход.") })), _jsx("ul", { className: "sec-list", children: list.map((s) => (_jsxs("li", { className: s.revoked ? "off" : "", children: [_jsxs("span", { children: [_jsx("b", { children: label(s.device) }), " ", s.id === sec?.current && _jsx("mark", { children: t("This device", "Това устройство") }), _jsxs("small", { children: [s.ip, " \u00B7 ", when(s.seen), s.revoked ? " · " + t("signed out", "излязъл") : ""] })] }), !s.revoked && s.id !== sec?.current && (_jsxs("button", { type: "button", disabled: pending, onClick: () => void mutate({ type: "revokeSession", id: s.id }, ["Device signed out", "Устройството е изключено"]), children: [_jsx(LogOut, { size: 14 }), " ", t("Sign out", "Изход")] }))] }, s.id))) }), _jsxs("div", { className: "sec-actions", children: [_jsxs("button", { type: "button", disabled: pending || active.length < 2, onClick: () => void mutate({ type: "revokeOthers" }, ["Other devices signed out", "Другите устройства са изключени"]), children: [_jsx(LogOut, { size: 14 }), " ", t("Sign out all other devices", "Изход от всички други устройства")] }), _jsxs("button", { type: "button", disabled: pending, onClick: () => void signOutEverywhere(), children: [_jsx(LogOut, { size: 14 }), " ", t("Sign out everywhere, including this device", "Изход навсякъде, включително от това устройство")] }), _jsxs("a", { className: "button", href: "/api/v1/export", download: true, children: [_jsx(Download, { size: 14 }), " ", t("Export my data", "Експорт на данните ми")] })] }), _jsxs("h3", { className: "sec-h", children: [_jsx(KeyRound, { size: 14 }), " ", t("Password", "Парола")] }), _jsx(PasswordForm, {}), _jsx("h3", { className: "sec-h", children: t("Blocked people", "Блокирани хора") }), blocked.length ? (_jsx("ul", { className: "sec-list", children: blocked.map((id) => (_jsxs("li", { children: [_jsx("span", { children: nameOf(id) }), _jsxs("button", { type: "button", disabled: pending, onClick: () => void mutate({ type: "relationship", id }, ["Unblocked", "Блокирането е премахнато"]), children: [_jsx(UserX, { size: 14 }), " ", t("Unblock", "Отблокирай")] })] }, id))) })) : (_jsx("small", { className: "muted", children: t("No blocked people.", "Няма блокирани хора.") })), _jsxs("h3", { className: "sec-h", children: [_jsx(VolumeX, { size: 14 }), " ", t("Muted people", "Заглушени хора")] }), _jsx("small", { className: "muted", children: t("Muting hides their posts from your feed.", "Заглушаването скрива публикациите им от лентата ти.") }), muted.length > 0 && (_jsx("ul", { className: "sec-list", children: muted.map((id) => (_jsxs("li", { children: [_jsx("span", { children: nameOf(id) }), _jsxs("button", { type: "button", disabled: pending, onClick: () => void mutate({ type: "muteUser", id }, ["Unmuted", "Заглушаването е премахнато"]), children: [_jsx(Volume2, { size: 14 }), " ", t("Unmute", "Включи")] })] }, id))) })), candidates.length > 0 && (_jsxs("div", { className: "sec-actions", children: [_jsxs("select", { "aria-label": t("Choose a person to mute", "Избери човек за заглушаване"), value: pick, onChange: (e) => setPick(e.target.value), children: [_jsx("option", { value: "", children: t("Choose a person", "Избери човек") }), candidates.map((p) => (_jsx("option", { value: p.id, children: p.name }, p.id)))] }), _jsxs("button", { type: "button", disabled: pending || !pick, onClick: async () => {
                            if (await mutate({ type: "muteUser", id: pick }, ["Muted", "Заглушен"]))
                                setPick("");
                        }, children: [_jsx(VolumeX, { size: 14 }), " ", t("Mute", "Заглуши")] })] })), _jsxs("h3", { className: "sec-h", children: [_jsx(Shield, { size: 14 }), " ", t("Privacy", "Поверителност")] }), _jsxs("ul", { className: "sec-list", children: [_jsxs("li", { children: [_jsx("span", { children: t("Profile", "Профил") }), _jsx("span", { children: data.me.preferences.privateProfile ? t("Private", "Частен") : t("Public", "Публичен") })] }), _jsxs("li", { children: [_jsx("span", { children: t("Two-factor authentication", "Двуфакторна автентикация") }), _jsx("span", { children: sec?.totp?.enabled ? t("On", "Включена") : t("Off", "Изключена") })] }), _jsxs("li", { children: [_jsx("span", { children: t("Blocked / muted people", "Блокирани / заглушени хора") }), _jsxs("span", { children: [blocked.length, " / ", muted.length] })] })] }), _jsx("small", { className: "muted", children: t("Change visibility and notifications in Settings.", "Видимостта и известията се сменят в Настройки.") })] }));
}
