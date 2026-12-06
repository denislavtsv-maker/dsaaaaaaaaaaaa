// This package is a production API build. Demo mode is intentionally disabled.
export const demoMode = false;
const root = "/api/v1";
let csrf = "";
async function request(path, method = "GET", body) {
    const headers = new Headers({ Accept: "application/json" });
    const isForm = body instanceof FormData;
    if (body && !isForm)
        headers.set("Content-Type", "application/json");
    if (method !== "GET")
        headers.set("X-CSRF-Token", csrf);
    let response;
    try {
        response = await fetch(`${root}${path}`, {
            method,
            headers,
            credentials: "same-origin",
            cache: "no-store",
            body: body ? (isForm ? body : JSON.stringify(body)) : undefined,
            signal: AbortSignal.timeout(12000),
        });
    }
    catch (error) {
        if (error?.name === "TimeoutError" || error?.name === "AbortError") {
            console.error("[AUREON] API timeout:", path);
            throw new Error("api_timeout");
        }
        // Keep the user-facing message short, but retain the route and browser
        // failure name in DevTools so a failed same-origin request is diagnosable.
        console.error("[AUREON] Network request failed:", path, error?.name || "NetworkError", error?.message || "");
        throw new Error("connection_failed");
    }
    const responseText = await response.text();
    let data = null;
    if (responseText) {
        try { data = JSON.parse(responseText); }
        catch { data = null; }
    }
    if (!response.ok) {
        const serverCode = data?.error?.code;
        if (typeof serverCode === "string" && serverCode) {
            const error = new Error(serverCode);
            error.status = response.status;
            error.path = path;
            error.reference = typeof data?.error?.reference === "string" ? data.error.reference : "";
            throw error;
        }
        if (response.status === 401) throw new Error("unauthenticated");
        const error = new Error(`api_http_${response.status}`);
        error.status = response.status;
        error.path = path;
        error.responseType = response.headers.get("content-type") || "unknown";
        throw error;
    }
    if (!data || typeof data !== "object" || Array.isArray(data)) {
        const error = new Error("api_invalid_response");
        error.path = path;
        error.responseType = response.headers.get("content-type") || "unknown";
        throw error;
    }
    return data;
}
export async function openSession() {
    const info = await request("/session");
    csrf = info.csrf;
    return info.authenticated;
}
export async function authenticate(kind, fields) {
    const info = await request(`/auth/${kind}`, "POST", fields);
    csrf = info.csrf;
}
export const fetchWorkspace = () => request("/state");
export const workspaceRequest = (path, fields) => request(path, fields ? "POST" : "GET", fields);
export const sendAction = (action) => request("/actions", "POST", action);
export const sendTyping = (id) => request("/actions", "POST", { type: "typing", id });
export async function uploadAttachment(file) {
    const form = new FormData();
    form.append("file", file);
    return request("/uploads", "POST", form);
}
export const requestRecovery = (email) => request("/auth/recover", "POST", { email });
export const resetPassword = (token, password) => request("/auth/reset", "POST", { token, password });
