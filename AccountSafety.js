import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useEffect, useState } from "react";
import { KeyRound, Trash2 } from "lucide-react";
import { useWorkspace } from "./state.js?v=20261206-v10-cpanel-repair-1";
export function TwoFactor() {
    const { t, data, mutate, pending } = useWorkspace();
    const tf = data.security?.totp;
    const fresh = data.security?.recovery;
    const [code, setCode] = useState("");
    const [pw, setPw] = useState("");
    const [codes, setCodes] = useState([]);
    useEffect(() => { if (fresh?.length)
        setCodes(fresh); }, [fresh]);
    if (!tf)
        return null;
    const box = { inputMode: "numeric", maxLength: 14, autoComplete: "one-time-code", value: code, onChange: (e) => setCode(e.target.value) };
    return (_jsxs("section", { className: "studio", "aria-label": "Two-factor authentication", children: [_jsxs("header", { children: [_jsxs("strong", { children: [_jsx(KeyRound, { size: 16, style: { verticalAlign: "-3px" } }), " ", t("Two-factor authentication", "Двуфакторна автентикация")] }), _jsx("span", { children: tf.enabled ? t("On", "Включена") : t("Off", "Изключена") })] }), !tf.enabled && !tf.secret && (_jsx("div", { className: "sec-actions", children: _jsx("button", { type: "button", disabled: pending, onClick: () => void mutate({ type: "totpBegin" }), children: t("Set up with an authenticator app", "Настрой с приложение за автентикация") }) })), !tf.enabled && tf.secret && (_jsxs(_Fragment, { children: [_jsx("small", { children: t("Add this key to Google Authenticator, Authy, 1Password or similar (time-based, 6 digits), then enter the current code.", "Добави този ключ в Google Authenticator, Authy, 1Password или подобно (по време, 6 цифри), после въведи текущия код.") }), _jsx("code", { className: "codes-one", children: tf.secret }), tf.uri && _jsx("small", { style: { wordBreak: "break-all" }, children: tf.uri }), _jsxs("div", { className: "sec-actions", children: [_jsx("input", { ...box, placeholder: "123456", "aria-label": t("Code", "Код") }), _jsx("button", { type: "button", disabled: pending || code.trim().length < 6, onClick: async () => { if (await mutate({ type: "totpEnable", text: code }, ["Two-factor is on", "2FA е включена"]))
                                    setCode(""); }, children: t("Confirm", "Потвърди") })] })] })), codes.length > 0 && (_jsxs(_Fragment, { children: [_jsx("strong", { children: t("Recovery codes — shown once, store them safely", "Кодове за възстановяване — показват се веднъж, запази ги") }), _jsx("div", { className: "codes", children: codes.map((c) => _jsx("code", { children: c }, c)) }), _jsx("button", { type: "button", onClick: () => setCodes([]), children: t("I saved them", "Запазих ги") })] })), tf.enabled && (_jsxs("div", { className: "sec-actions", children: [_jsx("input", { type: "password", autoComplete: "current-password", value: pw, onChange: (e) => setPw(e.target.value), placeholder: t("Password", "Парола") }), _jsx("input", { ...box, placeholder: "123456", "aria-label": t("Code", "Код") }), _jsx("button", { type: "button", className: "danger", disabled: pending || !pw || code.trim().length < 6, onClick: async () => { if (await mutate({ type: "totpDisable", target: pw, text: code }, ["Two-factor is off", "2FA е изключена"])) {
                            setPw("");
                            setCode("");
                        } }, children: t("Turn off", "Изключи") })] }))] }));
}
export function DangerZone() {
    const { t, mutate, pending } = useWorkspace();
    const [pw, setPw] = useState("");
    const [word, setWord] = useState("");
    return (_jsxs("section", { className: "studio", "aria-label": "Delete account", children: [_jsx("header", { children: _jsxs("strong", { children: [_jsx(Trash2, { size: 16, style: { verticalAlign: "-3px" } }), " ", t("Delete account", "Изтриване на акаунт")] }) }), _jsx("small", { children: t("Permanently deletes your profile, posts, comments, messages and Vault. Circles you own and rooms you host must be removed first. This cannot be undone.", "Изтрива завинаги профила, публикациите, коментарите, съобщенията и Трезора ти. Кръговете и стаите, които притежаваш, трябва първо да се премахнат. Не може да се отмени.") }), _jsxs("div", { className: "sec-actions", children: [_jsx("input", { type: "password", autoComplete: "current-password", value: pw, onChange: (e) => setPw(e.target.value), placeholder: t("Password", "Парола") }), _jsx("input", { value: word, onChange: (e) => setWord(e.target.value), placeholder: t("Type DELETE", "Напиши DELETE") }), _jsx("button", { type: "button", className: "danger", disabled: pending || !pw || word !== "DELETE", onClick: () => void mutate({ type: "deleteAccount", target: pw, text: word }), children: t("Delete forever", "Изтрий завинаги") })] })] }));
}
