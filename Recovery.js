import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { Mail } from "lucide-react";
import { demoMode, requestRecovery, resetPassword } from "./api.js?v=20261206-v10-cpanel-repair-1";
import { useWorkspace } from "./state.js?v=20261206-v10-cpanel-repair-1";
export function RecoverPage() {
    const { t } = useWorkspace();
    const [email, setEmail] = useState("");
    const [sent, setSent] = useState(false);
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState("");
    return (_jsx("div", { className: "auth-layout", children: _jsxs("section", { className: "panel padded auth-card", children: [_jsx("h2", { children: t("Reset your password", "Възстанови паролата си") }), sent ? (_jsx("p", { role: "status", children: t("If an account exists for this address, a reset link is on its way. The link works once and expires in 30 minutes.", "Ако има акаунт с този адрес, линкът за възстановяване е на път. Работи веднъж и изтича след 30 минути.") })) : (_jsxs("form", { className: "stack", onSubmit: async (e) => {
                        e.preventDefault();
                        setBusy(true);
                        setError("");
                        try {
                            if (!demoMode)
                                await requestRecovery(email);
                            setSent(true);
                        }
                        catch {
                            setError(t("The request did not go through. Try again later.", "Заявката не мина. Опитай по-късно."));
                        }
                        finally {
                            setBusy(false);
                        }
                    }, children: [_jsxs("label", { children: [t("Email", "Имейл"), _jsx("input", { type: "email", required: true, autoComplete: "email", value: email, onChange: (e) => setEmail(e.target.value) })] }), _jsxs("button", { className: "button primary", type: "submit", disabled: busy, children: [_jsx(Mail, { size: 16 }), " ", t("Send reset link", "Изпрати линк")] }), error && _jsx("small", { role: "alert", children: error })] })), _jsx(Link, { className: "text-link", to: "/login", children: t("Back to sign in", "Обратно към вход") })] }) }));
}
export function ResetPage() {
    const { t } = useWorkspace();
    const { token = "" } = useParams();
    const nav = useNavigate();
    const [password, setPassword] = useState("");
    const [again, setAgain] = useState("");
    const [busy, setBusy] = useState(false);
    const [done, setDone] = useState(false);
    const [error, setError] = useState("");
    const ready = password.length >= 12 && password === again;
    return (_jsx("div", { className: "auth-layout", children: _jsxs("section", { className: "panel padded auth-card", children: [_jsx("h2", { children: t("Choose a new password", "Избери нова парола") }), done ? (_jsxs(_Fragment, { children: [_jsx("p", { role: "status", children: t("Password changed. Sign in with the new password.", "Паролата е сменена. Влез с новата парола.") }), _jsx(Link, { className: "text-link", to: "/login", children: t("Sign in", "Вход") })] })) : (_jsxs("form", { className: "stack", onSubmit: async (e) => {
                        e.preventDefault();
                        if (!ready)
                            return;
                        setBusy(true);
                        setError("");
                        try {
                            if (!demoMode)
                                await resetPassword(token, password);
                            setDone(true);
                            if (demoMode)
                                nav("/login", { replace: true });
                        }
                        catch (err) {
                            setError(err instanceof Error && err.message === "reset_invalid"
                                ? t("This link is invalid or has expired. Request a new one.", "Линкът е невалиден или е изтекъл. Поискай нов.")
                                : t("The password could not be changed. Try again.", "Паролата не можа да се смени. Опитай пак."));
                        }
                        finally {
                            setBusy(false);
                        }
                    }, children: [_jsxs("label", { children: [t("New password (at least 12 characters)", "Нова парола (поне 12 символа)"), _jsx("input", { type: "password", autoComplete: "new-password", value: password, onChange: (e) => setPassword(e.target.value) })] }), _jsxs("label", { children: [t("Repeat new password", "Повтори новата парола"), _jsx("input", { type: "password", autoComplete: "new-password", value: again, onChange: (e) => setAgain(e.target.value) })] }), again.length > 0 && again !== password && _jsx("small", { role: "alert", children: t("The passwords do not match.", "Паролите не съвпадат.") }), _jsx("button", { className: "button primary", type: "submit", disabled: busy || !ready, children: t("Change password", "Смени паролата") }), error && _jsx("small", { role: "alert", children: error })] }))] }) }));
}
