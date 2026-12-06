import { jsx as _jsx } from "react/jsx-runtime";
import { RouterProvider } from "react-router";
import { router } from "./app/routes.js?v=20261206-ui-menu-polish-2";
import { AppState } from "./app/state.js?v=20261206-v10-cpanel-repair-1";
export default function App() {
    return (_jsx(AppState, { children: _jsx(RouterProvider, { router: router }) }));
}
