import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useRef, useState } from "react";

// Crop step for community avatars and covers. The frame has a fixed aspect ratio.
// The picture can be dragged, nudged with the arrow keys and zoomed. Confirming draws
// exactly the framed area onto a canvas at outputWidth and returns it as a File (WebP,
// JPEG fallback). Nothing is uploaded here; the caller decides when to upload.
export function ImageCropper({ file, aspect, outputWidth, name, t, onCancel, onConfirm }) {
    const [src, setSrc] = useState("");
    const [natural, setNatural] = useState(null);
    const [zoom, setZoom] = useState(1);
    const [offset, setOffset] = useState({ x: 0, y: 0 });
    const [frame, setFrame] = useState({ w: 280, h: 280 / aspect });
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState("");
    const wrapRef = useRef(null);
    const imgRef = useRef(null);
    const drag = useRef(null);

    useEffect(() => {
        const url = URL.createObjectURL(file);
        setSrc(url);
        return () => URL.revokeObjectURL(url);
    }, [file]);

    useEffect(() => {
        const el = wrapRef.current;
        if (!el) return undefined;
        const measure = () => {
            const w = Math.max(160, Math.min(el.clientWidth, 420));
            setFrame({ w, h: Math.round(w / aspect) });
        };
        measure();
        const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(measure);
        observer?.observe(el);
        window.addEventListener("resize", measure);
        return () => {
            observer?.disconnect();
            window.removeEventListener("resize", measure);
        };
    }, [aspect]);

    const baseScale = natural ? Math.max(frame.w / natural.w, frame.h / natural.h) : 1;
    const scale = baseScale * zoom;

    useEffect(() => {
        if (!natural) return;
        const s = Math.max(frame.w / natural.w, frame.h / natural.h);
        setOffset({ x: (frame.w - natural.w * s) / 2, y: (frame.h - natural.h * s) / 2 });
        setZoom(1);
    }, [natural, frame.w, frame.h]);

    // Keeps the picture covering the frame: its offset can never leave an empty edge.
    function clamp(x, y, s = scale) {
        if (!natural) return { x: 0, y: 0 };
        return {
            x: Math.min(0, Math.max(frame.w - natural.w * s, x)),
            y: Math.min(0, Math.max(frame.h - natural.h * s, y)),
        };
    }

    function zoomKeepingCenter(nextZoom) {
        const nextScale = baseScale * nextZoom;
        const cx = frame.w / 2;
        const cy = frame.h / 2;
        const imgX = (cx - offset.x) / scale;
        const imgY = (cy - offset.y) / scale;
        setOffset(clamp(cx - imgX * nextScale, cy - imgY * nextScale, nextScale));
        setZoom(nextZoom);
    }

    function onPointerDown(event) {
        if (!natural) return;
        event.currentTarget.setPointerCapture?.(event.pointerId);
        drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY, start: offset };
    }
    function onPointerMove(event) {
        const d = drag.current;
        if (!d || d.id !== event.pointerId) return;
        setOffset(clamp(d.start.x + event.clientX - d.x, d.start.y + event.clientY - d.y));
    }
    function onPointerUp(event) {
        if (drag.current?.id === event.pointerId) drag.current = null;
    }
    function onKeyDown(event) {
        const step = event.shiftKey ? 30 : 8;
        const moves = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] };
        const move = moves[event.key];
        if (!move || !natural) return;
        event.preventDefault();
        setOffset((o) => clamp(o.x + move[0], o.y + move[1]));
    }

    function encode(canvas) {
        return new Promise((resolve, reject) => {
            canvas.toBlob((webp) => {
                if (webp && webp.type === "image/webp") return resolve(webp);
                canvas.toBlob((jpeg) => (jpeg ? resolve(jpeg) : reject(new Error("encode_failed"))), "image/jpeg", 0.9);
            }, "image/webp", 0.9);
        });
    }

    async function confirm() {
        if (!natural || busy) return;
        setBusy(true);
        setError("");
        try {
            const outW = outputWidth;
            const outH = Math.round(outputWidth / aspect);
            const canvas = document.createElement("canvas");
            canvas.width = outW;
            canvas.height = outH;
            const ctx = canvas.getContext("2d");
            ctx.imageSmoothingQuality = "high";
            ctx.drawImage(imgRef.current, -offset.x / scale, -offset.y / scale, frame.w / scale, frame.h / scale, 0, 0, outW, outH);
            const blob = await encode(canvas);
            const ext = blob.type === "image/webp" ? "webp" : "jpg";
            onConfirm(new File([blob], `${name}.${ext}`, { type: blob.type }));
        } catch {
            setError(t("The image could not be prepared. Try another file.", "Изображението не можа да се подготви. Опитай с друг файл."));
        } finally {
            setBusy(false);
        }
    }

    return _jsxs("section", {
        className: "image-cropper",
        "aria-label": t("Crop image", "Изрязване на изображението"),
        children: [
            _jsx("div", {
                className: "image-cropper-viewport",
                ref: wrapRef,
                children: _jsxs("div", {
                    className: "image-cropper-stage",
                    role: "application",
                    tabIndex: 0,
                    "aria-label": t("Drag or use the arrow keys to position the image", "Плъзни или използвай стрелките, за да позиционираш снимката"),
                    style: { width: frame.w, height: frame.h },
                    onPointerDown,
                    onPointerMove,
                    onPointerUp,
                    onPointerCancel: onPointerUp,
                    onKeyDown,
                    children: [
                        src && _jsx("img", {
                            ref: imgRef,
                            src,
                            alt: "",
                            draggable: false,
                            onLoad: (e) => setNatural({ w: e.currentTarget.naturalWidth, h: e.currentTarget.naturalHeight }),
                            style: natural
                                ? { width: natural.w * scale, height: natural.h * scale, transform: `translate(${offset.x}px, ${offset.y}px)` }
                                : { visibility: "hidden" },
                        }),
                        _jsx("div", { className: "image-cropper-grid", "aria-hidden": "true" }),
                    ],
                }),
            }),
            _jsx("p", {
                className: "image-cropper-hint",
                children: t("Drag to reposition. Zoom until the subject fills the frame.", "Плъзни, за да позиционираш. Увеличи, докато обектът запълни рамката."),
            }),
            _jsxs("div", {
                className: "image-cropper-controls",
                children: [
                    _jsx("label", {
                        className: "image-cropper-zoom",
                        children: [
                            _jsx("span", { children: t("Zoom", "Мащаб") }),
                            _jsx("input", {
                                type: "range",
                                min: "1",
                                max: "4",
                                step: "0.01",
                                value: zoom,
                                disabled: !natural,
                                onChange: (e) => zoomKeepingCenter(Number(e.target.value)),
                            }),
                        ],
                    }),
                ],
            }),
            error && _jsx("p", { className: "image-cropper-error", role: "alert", children: error }),
            _jsxs("div", {
                className: "image-cropper-actions",
                children: [
                    _jsx("button", { type: "button", className: "button ghost small", onClick: onCancel, disabled: busy, children: t("Cancel", "Отказ") }),
                    _jsx("button", {
                        type: "button",
                        className: "button primary small",
                        onClick: confirm,
                        disabled: !natural || busy,
                        children: busy ? t("Preparing…", "Подготвяне…") : t("Use this crop", "Запази изрязването"),
                    }),
                ],
            }),
        ],
    });
}
