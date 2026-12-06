import { jsx as _jsx } from "react/jsx-runtime";
import { createContext, useMemo, useCallback, useContext, useEffect, useRef, useState, } from "react";
import { authenticate, demoMode, fetchWorkspace, openSession, sendAction, uploadAttachment, } from "./api.js?v=20261206-v10-cpanel-repair-1";
import { isLang, isRtl, translate } from "./locales.js?v=20261206-v10-cpanel-repair-1";
export const dictionary = {
    home: ["Home", "Начало"],
    pulse: ["Neural Pulse", "Neural Pulse"],
    circles: ["Circles", "Кръгове"],
    messages: ["Messages", "Съобщения"],
    friends: ["Friends", "Приятели"],
    live: ["Live Rooms", "Стаи на живо"],
    arcade: ["Arcade", "Аркада"],
    vault: ["Vault", "Трезор"],
    intelligence: ["Intelligence", "Интелект"],
    discover: ["Discover", "Открий"],
    notifications: ["Notifications", "Известия"],
    profile: ["Profile", "Профил"],
    settings: ["Settings", "Настройки"],
    store: ["Store", "Магазин"],
    help: ["Help Center", "Помощен център"],
    admin: ["Administration", "Администрация"],
    login: ["Log in", "Вход"],
    register: ["Create account", "Регистрация"],
    logout: ["Log out", "Изход"],
};
export const statusLabels = {
    online: ["Online", "На линия"],
    idle: ["Idle", "Неактивен"],
    offline: ["Offline", "Извън линия"],
};
const errors = {
    connection_failed: [
        "Could not reach the AUREON API. Check the hosting API route, network and PHP error log.",
        "Връзката с API на AUREON не успя. Провери API маршрута, мрежата и PHP error log.",
    ],
    database_operation_failed: [
        "The server could not complete this database operation. Check the migration status and PHP error log.",
        "Сървърът не успя да изпълни операцията в базата. Провери миграциите и PHP error log.",
    ],
    schema_missing: [
        "The database schema is incomplete. Open /api/v1/health-check.php and apply only the missing migrations.",
        "Структурата на базата е непълна. Отвори /api/v1/health-check.php и приложи само липсващите миграции.",
    ],
    protected_role: ["This system role is protected.", "Тази системна роля е защитена."],
    invalid_signature: ["The payment provider signature could not be verified. No payment state was changed.", "Подписът от платежния доставчик не можа да бъде проверен. Състоянието на плащането не е променено."],
    pinboard_migration_required: [
        "Message pins require migration 022_message_pinboard.sql. Back up the database, apply the missing migration once, then reload.",
        "Закачането на съобщения изисква миграция 022_message_pinboard.sql. Направи backup, приложи я еднократно и презареди.",
    ],
    migration_019_required: [
        "Community profiles and custom roles require database migration 019. Back up the database, apply database/019_community_roles_permissions.sql once, then reload.",
        "Профилите на общностите и персонализираните роли изискват миграция 019. Направи backup, приложи database/019_community_roles_permissions.sql еднократно и презареди.",
    ],
    migration_020_required: [
        "Community message attachments require database migration 020. Back up the database, apply database/020_community_attachments.sql once, then reload.",
        "Прикачените файлове в общностите изискват миграция 020. Направи backup, приложи database/020_community_attachments.sql еднократно и презареди.",
    ],
    profile_glow_migration_required: [
        "Profile glow settings require database migration 027_profile_glow.sql.",
        "Настройката за сияние на корицата изисква миграция database/027_profile_glow.sql. Направи backup и я приложи еднократно.",
    ],
    profile_cosmetics_migration_required: [
        "Avatar frames and profile palettes require database migration 029_profile_cosmetics.sql.",
        "Рамките за аватар и цветовите палитри изискват database/029_profile_cosmetics.sql. Направи backup и приложи миграцията еднократно.",
    ],
    store_migration_required: [
        "The AUREON Store schema is missing. Apply database/007_store_v2.sql before profile cosmetics.",
        "Липсва схемата на магазина. Приложи database/007_store_v2.sql преди профилните козметики.",
    ],
    api_timeout: [
        "The AUREON API did not respond within 12 seconds. Check PHP/MySQL availability.",
        "API на AUREON не отговори до 12 секунди. Провери дали PHP и MySQL работят.",
    ],
    api_invalid_response: [
        "The AUREON server returned an invalid response. Check the API rewrite and PHP error log.",
        "Сървърът на AUREON върна невалиден отговор. Провери API rewrite правилата и PHP error log.",
    ],
    database_access_denied: [
        "The hosting database user was denied access. Check the cPanel database privileges.",
        "Потребителят на базата няма достъп. Провери правата му в cPanel.",
    ],
    database_not_found: [
        "The configured AUREON database was not found. Check its full cPanel name.",
        "Конфигурираната база AUREON не е намерена. Провери пълното ѝ име в cPanel.",
    ],
    database_unreachable: [
        "The MySQL server could not be reached. Check the hosting database host.",
        "MySQL сървърът не може да бъде достигнат. Провери DB host настройката.",
    ],
    password_algorithm_unavailable: [
        "This account uses a password hash unsupported by the current PHP build. Use password recovery to set a compatible hash.",
        "Този профил използва неподдържан алгоритъм за парола. Използвай възстановяване на парола.",
    ],
    server_internal_error: [
        "The AUREON server encountered an internal error. Check the PHP error log.",
        "Възникна вътрешна грешка в AUREON. Провери PHP error log.",
    ],
    pins_migration_required: [
        "Orbit pins require migration 015_workspace_pins.sql. Back up the database, apply it once, then reload.",
        "Orbit изисква миграция 015_workspace_pins.sql. Направи backup, приложи я еднократно и презареди.",
    ],
    migration_023_required: [
        "Events, Worlds, Duo Space, Team Finder, Notification Center and AURA usage require database migration 023_aureon_workspace.sql.",
        "Събитията, Worlds, Duo Space, Team Finder, Центърът за известия и AURA AI статистиката изискват миграция 023_aureon_workspace.sql.",
    ],
    sticker_delivery_migration_required: [
        "Sticker delivery needs database migration 030_sticker_delivery_repair.sql. Back up the database, apply it once, then reload.",
        "Изпращането и каталогът със стикери изискват миграция database/030_sticker_delivery_repair.sql. Направи backup, приложи я еднократно и презареди.",
    ],
    server_setup_error: [
        "The PHP API could not find its private backend files. Check the cPanel folder layout.",
        "PHP API не намира частните backend файлове. Провери структурата на папките в cPanel.",
    ],
    server_config_error: [
        "The PHP API could not load its private config.php. Keep it outside public_html and verify its syntax.",
        "PHP API не може да зареди частния config.php. Дръж го извън public_html и провери синтаксиса му.",
    ],
    php_extension_missing: [
        "A required PHP extension is disabled. Enable pdo_mysql, mbstring and fileinfo in cPanel.",
        "Липсва PHP разширение. Активирай pdo_mysql, mbstring и fileinfo в cPanel.",
    ],
    unauthenticated: ["Please sign in again.", "Моля, влез отново."],
    invalid_credentials: ["Email or password is incorrect.", "Неправилен имейл или парола."],
    totp_required: ["Enter your 6-digit authentication code (or a recovery code).", "Въведи 6-цифрения код за автентикация (или код за възстановяване)."],
    invalid_code: ["The code is incorrect.", "Кодът е неправилен."],
    conflict: ["This record already exists.", "Този запис вече съществува."],
    forbidden: ["You don’t have permission for this action.", "Нямаш разрешение за това действие."],
    invalid_input: ["Check the values and try again.", "Провери стойностите и опитай отново."],
    csrf: [
        "The session expired. Reload this page and try again.",
        "Сесията изтече. Презареди и опитай отново.",
    ],
    rate_limited: [
        "Too many requests. Try again shortly.",
        "Твърде много заявки. Опитай след малко.",
    ],
    not_available: [
        "This feature is not connected to a production service yet.",
        "Тази функция още не е свързана с продукционна услуга.",
    ],
    limit_reached: ["You can add up to 10 reactions to a message.", "Можеш да добавиш до 10 реакции към съобщение."],
    locked: ["This item unlocks at a higher level.", "Този артикул се отключва на по-високо ниво."],
    already_owned: ["You already own this item.", "Вече притежаваш този артикул."],
    insufficient_diamonds: [
        "Not enough diamonds for this item.",
        "Нямаш достатъчно диаманти за този артикул.",
    ],
    file_too_large: [
        "Choose a file smaller than 1 MB in the demo or 5 MB on the server.",
        "Избери файл под 1 MB в демото или 5 MB на сървъра.",
    ],
    storage: ["Local storage is full or unavailable.", "Локалното хранилище е пълно или недостъпно."],
    not_found: ["This resource could not be found.", "Този ресурс не е намерен."],
    migration_016_required: ["Channel management needs database migration 016. Apply it once, then reload.", "Управлението на каналите изисква миграция 016. Приложи я веднъж и презареди."],
    migration_017_required: ["Channel grouping needs database migration 017. Apply it once, then reload.", "Групирането на каналите изисква миграция 017. Приложи я веднъж и презареди."],
    migration_016_017_required: ["Channel appearance and grouping need database migrations 016 and 017. Apply any missing migration, then reload.", "Иконите, цветовете и групите на каналите изискват миграции 016 и 017. Приложи липсващите миграции и презареди."],
    migration_018_required: ["Community stickers need database migration 018. Apply it once, then reload.", "Стикерите в общностите изискват миграция 018. Приложи я веднъж и презареди."],
    self_role_change: ["You cannot change your own administrator role.", "Не можеш да променяш собствената си администраторска роля."],
    last_admin: ["The last administrator cannot be demoted.", "Последният администратор не може да бъде лишен от права."],
    protected_channel: ["The default channel cannot be deleted.", "Основният канал не може да бъде изтрит."],
    no_move: ["The channel is already at the edge of this group.", "Каналът вече е на края на групата."],
    last_channel: ["A community must keep at least one channel.", "Общността трябва да има поне един канал."],
};
const AppContext = createContext(null);
export const useApp = () => useContext(AppContext);
export function useWorkspace() {
    const app = useApp();
    return { ...app, data: app.data };
}
function getLang() {
    try {
        const v = localStorage.getItem("aureon-language");
        return isLang(v) ? v : "bg";
    }
    catch {
        return "bg";
    }
}
export function AppState({ children }) {
    const [data, setData] = useState(null);
    const [lang, setLocalLang] = useState(getLang);
    const [loading, setLoading] = useState(true);
    const [failure, setFailure] = useState("");
    const [pending, setPending] = useState(false);
    const [toast, setToast] = useState("");
    const timer = useRef(null);
    const working = useRef(false);
    const revision = useRef(0);
    const t = useCallback((en, bg) => {
        const base = typeof en === "string" ? en : en[0];
        if (lang === "bg")
            return typeof en === "string" ? bg || en : en[1];
        return translate(lang, base) ?? base;
    }, [lang]);
    const setLang = useCallback((l) => {
        setLocalLang(l);
        try {
            localStorage.setItem("aureon-language", l);
        }
        catch {
        }
    }, []);
    const notify = (message) => {
        if (timer.current)
            clearTimeout(timer.current);
        setToast(t(message));
        timer.current = setTimeout(() => setToast(""), 3500);
    };
    const refresh = useCallback(async () => {
        setLoading(true);
        setFailure("");
        try {
            if (demoMode) {
                const { loadDemo } = await import("./demo.js?v=20261206-v10-cpanel-repair-1");
                setData(loadDemo());
            }
            else {
                const hasSession = await openSession();
                const next = hasSession ? await fetchWorkspace() : null;
                setData(next);
                if (next)
                    setLang(next.me.preferences.language);
            }
        }
        catch (e) {
            setFailure(e.message);
        }
        finally {
            setLoading(false);
        }
    }, [setLang]);
    useEffect(() => {
        void refresh();
    }, [refresh]);
    useEffect(() => {
        document.documentElement.lang = lang;
        document.documentElement.dir = isRtl(lang) ? "rtl" : "ltr";
    }, [lang]);
    useEffect(() => {
        document.documentElement.dataset.theme = data?.me.preferences.theme || "light";
    }, [data?.me.preferences.theme]);
    const active = !!data;
    useEffect(() => {
        if (!active || demoMode)
            return;
        let mounted = true;
        let fetching = false;
        let lastPoll = Date.now();
        const interval = setInterval(async () => {
            const wait = /\/messages\/[^/]+/.test(window.location.pathname) ? 5500 : 20000;
            if (document.hidden || working.current || fetching || Date.now() - lastPoll < wait)
                return;
            fetching = true;
            lastPoll = Date.now();
            const stamp = revision.current;
            try {
                const current = await fetchWorkspace();
                if (mounted && stamp === revision.current)
                    setData(current);
            }
            catch (e) {
                if (mounted && stamp === revision.current && e.message === "unauthenticated")
                    setData(null);
            }
            finally {
                fetching = false;
            }
        }, 2000);
        return () => {
            mounted = false;
            clearInterval(interval);
        };
    }, [active]);
    const reject = (e) => {
        const code = e.message;
        if (code === "unauthenticated")
            setData(null);
        const http = /^api_http_(\d{3})$/.exec(code || "");
        const message = http
            ? [`The AUREON API returned HTTP ${http[1]}. Check api/v1 routing and the PHP error log.`, `API на AUREON върна HTTP ${http[1]}. Провери маршрутизацията на api/v1 и PHP error log.`]
            : (errors[code] || errors.server_internal_error);
        console.error("[AUREON] Request failed:", { code: code || "unknown_error", status: e?.status || null, path: e?.path || null, reference: e?.reference || null });
        notify(message);
    };
    async function mutate(action, success) {
        if (!data || working.current)
            return false;
        working.current = true;
        revision.current++;
        setPending(true);
        try {
            if (demoMode) {
                const { updateDemo, writeDemo } = await import("./demo.js?v=20261206-v10-cpanel-repair-1");
                const next = updateDemo(data, action);
                try {
                    writeDemo(next);
                }
                catch {
                    throw new Error("storage");
                }
                setData(next);
            }
            else
                setData(await sendAction(action));
            if (action.prefs?.language)
                setLang(action.prefs.language);
            if (success)
                notify(success);
            return true;
        }
        catch (e) {
            reject(e);
            return false;
        }
        finally {
            working.current = false;
            setPending(false);
        }
    }
    async function auth(kind, fields = {}) {
        if (working.current)
            return false;
        if (demoMode) {
            notify([
                "Account authentication is available in API mode only.",
                "Входът и регистрацията са достъпни само в API режим.",
            ]);
            return false;
        }
        working.current = true;
        revision.current++;
        setPending(true);
        try {
            await authenticate(kind, kind === "register" ? { ...fields, language: lang } : fields);
            const next = kind === "logout" ? null : await fetchWorkspace();
            setData(next);
            if (next)
                setLang(next.me.preferences.language);
            return true;
        }
        catch (e) {
            reject(e);
            return false;
        }
        finally {
            working.current = false;
            setPending(false);
        }
    }
    async function attach(file) {
        try {
            if (file.size > (demoMode ? 1 : 5) * 1024 * 1024)
                throw new Error("file_too_large");
            if (!demoMode)
                return await uploadAttachment(file);
            const url = await new Promise((resolve, reject) => {
                const r = new FileReader();
                r.onload = () => resolve(String(r.result));
                r.onerror = reject;
                r.readAsDataURL(file);
            });
            return { name: file.name, type: file.type, url };
        }
        catch (e) {
            reject(e);
            return null;
        }
    }
    const visibleData = useMemo(() => data
        ? { ...data, posts: data.posts.filter((p) => !(data.security?.muted ?? []).includes(p.user)) }
        : data, [data]);
    return (_jsx(AppContext.Provider, { value: {
            data: visibleData,
            pending,
            loading,
            failure: failure ? t(errors[failure] || errors.server_internal_error) : "",
            lang,
            setLang,
            t,
            toast,
            notify,
            mutate,
            refresh,
            auth,
            attach,
        }, children: children }));
}
