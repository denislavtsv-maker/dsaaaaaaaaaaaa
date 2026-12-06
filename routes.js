import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Link, createBrowserRouter } from "react-router";
import Home, { GamingHub } from "./Observatory.js?v=20261206-v10-cpanel-repair-1";
import { AdminGuard, Shell } from "./Shell.js?v=20261206-ui-menu-polish-2";
import { useApp } from "./state.js?v=20261206-v10-cpanel-repair-1";
import { Empty } from "./ui.js?v=20261206-v10-cpanel-repair-1";
function NotFound() {
    const { t } = useApp();
    return (_jsxs("div", { className: "panel padded stack", children: [_jsx(Empty, { title: ["This signal was not found", "Сигналът не е намерен"], detail: [
                    "The page may have moved, or the address is incorrect.",
                    "Страницата може да е преместена или адресът е грешен.",
                ] }), _jsx(Link, { className: "button secondary", to: "/", children: t("Back home", "Към началото") })] }));
}
function RouteLoading() {
    const { t } = useApp();
    return (_jsxs("div", { className: "loading", role: "status", children: [_jsx("span", { className: "spinner" }), t("Opening AUREON…", "Зареждане на AUREON…")] }));
}
const account = () => import("./Account.js?v=20261206-v10-cpanel-repair-1");
const community = () => import("./Community.js?v=20261206-v10-cpanel-repair-1");
const experiences = () => import("./Experiences.js?v=20261206-v10-cpanel-repair-1");
const workspace = () => import("./WorkspaceV8.js?v=20261206-v10-cpanel-repair-1");
export const router = createBrowserRouter([
    {
        path: "/",
        Component: Shell,
        HydrateFallback: RouteLoading,
        children: [
            { index: true, Component: Home },
            { path: "events/:eventId?", lazy: async () => ({ Component: (await workspace()).Events }) },
            { path: "world", lazy: async () => ({ Component: (await workspace()).World }) },
            { path: "worlds/:handle", lazy: async () => ({ Component: (await workspace()).World }) },
            { path: "duo/:friendId?", lazy: async () => ({ Component: (await workspace()).Duo }) },
            { path: "gaming", Component: GamingHub },
            { path: "teams", lazy: async () => ({ Component: (await workspace()).Teams }) },
            { path: "pulse", lazy: async () => ({ Component: (await community()).Pulse }) },
            {
                path: "discover",
                lazy: async () => ({ Component: (await import("./Discover.js?v=20261206-v10-cpanel-repair-1")).default }),
            },
            {
                path: "circles/:circleId?",
                lazy: async () => ({ Component: (await community()).Circles }),
            },
            {
                path: "messages/:conversationId?",
                lazy: async () => ({ Component: (await import("./Messages.js?v=20261206-chatgpt-experience-1")).Messages }),
            },
            {
                path: "pinboard",
                lazy: async () => ({ Component: (await import("./Pinboard.js?v=20261206-v10-cpanel-repair-1")).Pinboard }),
            },
            { path: "friends", lazy: async () => ({ Component: (await account()).Friends }) },
            {
                path: "live/:roomId?",
                lazy: async () => ({ Component: (await experiences()).LiveRooms }),
            },
            {
                path: "arcade/:gameId?",
                lazy: async () => ({ Component: (await experiences()).Arcade }),
            },
            { path: "vault", lazy: async () => ({ Component: (await import("./Vault.js?v=20261206-v10-cpanel-repair-1")).Vault }) },
            {
                path: "intelligence/:chatId?",
                lazy: async () => ({ Component: (await workspace()).Aura }),
            },
            {
                path: "notifications",
                lazy: async () => ({ Component: (await workspace()).NoticeCenter }),
            },
            {
                path: "profile/:personId?",
                lazy: async () => ({ Component: (await account()).Profile }),
            },
            { path: "settings", lazy: async () => ({ Component: (await account()).Settings }) },
            { path: "store", lazy: async () => ({ Component: (await experiences()).Store }) },
            { path: "help", lazy: async () => ({ Component: (await account()).Help }) },
            {
                path: "admin",
                lazy: async () => {
                    const { Admin } = await account();
                    return {
                        Component: () => (_jsx(AdminGuard, { children: _jsx(Admin, {}) })),
                    };
                },
            },
            { path: "login", lazy: async () => ({ Component: (await account()).AuthPage }) },
            { path: "recover", lazy: async () => ({ Component: (await import("./Recovery.js?v=20261206-v10-cpanel-repair-1")).RecoverPage }) },
            { path: "reset/:token", lazy: async () => ({ Component: (await import("./Recovery.js?v=20261206-v10-cpanel-repair-1")).ResetPage }) },
            {
                path: "register",
                lazy: async () => {
                    const { AuthPage } = await account();
                    return { Component: () => _jsx(AuthPage, { register: true }) };
                },
            },
            { path: "*", Component: NotFound },
        ],
    },
], { basename: "/" });
