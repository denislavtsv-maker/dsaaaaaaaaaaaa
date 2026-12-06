import { useSearchParams } from "react-router";
export function useModuleNavigation() {
    const [params, setParams] = useSearchParams();
    function update(key, value) {
        const next = new URLSearchParams(params);
        if (value)
            next.set(key, value);
        else
            next.delete(key);
        setParams(next, { replace: key === "compose", preventScrollReset: true });
    }
    return {
        view: params.get("view") || "all",
        setView: (value) => update("view", value === "all" ? "" : value),
        composing: params.get("compose") === "1",
        setComposing: (open) => update("compose", open ? "1" : ""),
    };
}
