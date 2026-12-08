"use client";
/**
 * Editing tools for apps that make images with AI: MaskEditor (paint the part of an image to
 * change, or extend its frame), OverlayEditor (place a logo or a product face on an image) and
 * JobTray (the jobs that run in the background, as a panel or a pill for the top bar).
 */
import * as React from "react";
import { cx } from "../cx.js";
import { useFormat, useLinkAs, useStrings } from "../context.js";
import { CREATOR_EDIT_STRINGS } from "../strings.js";
import { Icon } from "../Icon.js";
import { registerIcons, type IconName } from "../icons.js";
import {
  alertTriangle,
  eraser,
  maskBrush,
  move,
  outpaint,
  rotateCw,
  squareDashed,
} from "../icon-library.js";
import { useControlled, useId } from "../hooks.js";
import { Badge, Button, IconButton } from "./foundation.js";
import { Segmented, Slider } from "./forms.js";
import { Textarea } from "./inputs.js";
import { SheetPopover } from "./sheet.js";
import type {
  CreatorJob,
  JobTrayProps,
  MaskEditorHandle,
  MaskEditorProps,
  MaskMode,
  MaskStroke,
  MaskTool,
  OutpaintPadding,
  OutpaintPreset,
  OverlayEditorProps,
  OverlayTransform,
} from "./types.js";

// the tools' icons come from the icon library
registerIcons({ alertTriangle, eraser, maskBrush, move, outpaint, rotateCw, squareDashed });

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

/* ════════ Mask maths (pure, tested without a canvas) ════════ */

/** An undo history of mask states: `past` before, `present`, `future` after an undo. */
export interface MaskHistory {
  past: MaskStroke[][];
  present: MaskStroke[];
  future: MaskStroke[][];
}
export type MaskHistoryAction =
  | { type: "add"; stroke: MaskStroke }
  | { type: "clear" }
  | { type: "undo" }
  | { type: "redo" }
  | { type: "set"; strokes: MaskStroke[] };

/** The next history for an action; adding or clearing drops what an undo had set aside. */
export function maskHistory(h: MaskHistory, a: MaskHistoryAction): MaskHistory {
  switch (a.type) {
    case "add":
      return { past: [...h.past, h.present], present: [...h.present, a.stroke], future: [] };
    case "clear":
      if (!h.present.length) return h;
      return { past: [...h.past, h.present], present: [], future: [] };
    case "undo": {
      if (!h.past.length) return h;
      const prev = h.past[h.past.length - 1]!;
      return { past: h.past.slice(0, -1), present: prev, future: [h.present, ...h.future] };
    }
    case "redo": {
      if (!h.future.length) return h;
      const [next, ...rest] = h.future;
      return { past: [...h.past, h.present], present: next!, future: rest };
    }
    case "set":
      return a.strokes === h.present ? h : { past: h.past, present: a.strokes, future: [] };
  }
}

/** Ready-made areas for the mask, reachable without a pointer: a rectangle in image pixels. */
export function maskRegion(
  region: "all" | "top" | "bottom" | "left" | "right" | "center",
  width: number,
  height: number,
): MaskStroke {
  const r: Record<typeof region, [number, number, number, number]> = {
    all: [0, 0, width, height],
    top: [0, 0, width, height / 2],
    bottom: [0, height / 2, width, height],
    left: [0, 0, width / 2, height],
    right: [width / 2, 0, width, height],
    center: [width / 4, height / 4, (width * 3) / 4, (height * 3) / 4],
  };
  const [x1, y1, x2, y2] = r[region];
  return {
    tool: "rect",
    size: 0,
    points: [
      { x: x1, y: y1 },
      { x: x2, y: y2 },
    ],
  };
}

const BUILT_IN_PRESETS: OutpaintPreset[] = [
  "zoom-1.5",
  "zoom-2",
  "square",
  "portrait",
  "story",
  "landscape",
];

/** Padding that gives the image a new frame (in image pixels; never crops). */
export function outpaintPreset(
  preset: OutpaintPreset,
  width: number,
  height: number,
): OutpaintPadding {
  const even = (extraW: number, extraH: number): OutpaintPadding => ({
    left: Math.round(extraW / 2),
    right: Math.round(extraW) - Math.round(extraW / 2),
    top: Math.round(extraH / 2),
    bottom: Math.round(extraH) - Math.round(extraH / 2),
  });
  const toRatio = (rw: number, rh: number) => {
    // grow the side that is too short so the frame reaches rw:rh
    const target = rw / rh;
    if (width / height < target) return even(height * target - width, 0);
    return even(0, width / target - height);
  };
  switch (preset) {
    case "zoom-1.5":
      return even(width * 0.5, height * 0.5);
    case "zoom-2":
      return even(width, height);
    case "square":
      return toRatio(1, 1);
    case "portrait":
      return toRatio(4, 5);
    case "story":
      return toRatio(9, 16);
    case "landscape":
      return toRatio(16, 9);
  }
}

/** Keeps each side between 0 and `max` times the image's side. */
export function clampPadding(
  p: OutpaintPadding,
  width: number,
  height: number,
  max = 1,
): OutpaintPadding {
  return {
    top: Math.round(clamp(p.top, 0, height * max)),
    bottom: Math.round(clamp(p.bottom, 0, height * max)),
    left: Math.round(clamp(p.left, 0, width * max)),
    right: Math.round(clamp(p.right, 0, width * max)),
  };
}

/** A frame preset's padding in image pixels (each side a share of that side of the image). */
export function framePadding(
  frame: OutpaintPadding,
  width: number,
  height: number,
): OutpaintPadding {
  return {
    top: Math.round(frame.top * height),
    bottom: Math.round(frame.bottom * height),
    left: Math.round(frame.left * width),
    right: Math.round(frame.right * width),
  };
}

const NO_PADDING: OutpaintPadding = { top: 0, right: 0, bottom: 0, left: 0 };
const SIDES = ["top", "right", "bottom", "left"] as const;
const samePadding = (a: OutpaintPadding, b: OutpaintPadding) => SIDES.every((k) => a[k] === b[k]);
/** Distance between two frames, each side as a share of the image's side. */
const frameDistance = (a: OutpaintPadding, b: OutpaintPadding, width: number, height: number) =>
  Math.abs(a.top - b.top) / height +
  Math.abs(a.bottom - b.bottom) / height +
  Math.abs(a.left - b.left) / width +
  Math.abs(a.right - b.right) / width;

/** The preset frame (or no extension) closest to `pad`; frames are in image pixels. */
export function nearestFrame(
  pad: OutpaintPadding,
  frames: OutpaintPadding[],
  width: number,
  height: number,
): OutpaintPadding {
  let best = NO_PADDING;
  let d = frameDistance(pad, NO_PADDING, width, height);
  for (const f of frames) {
    const fd = frameDistance(pad, f, width, height);
    if (fd < d) {
      best = f;
      d = fd;
    }
  }
  return best;
}

/**
 * The next preset frame when one side grows (`dir` 1) or shrinks (−1): the nearest step on that
 * side, then the frame closest to the current one. Shrinking can end at no extension; null when
 * there is no further step.
 */
export function stepFrame(
  pad: OutpaintPadding,
  frames: OutpaintPadding[],
  side: keyof OutpaintPadding,
  dir: 1 | -1,
  width: number,
  height: number,
): OutpaintPadding | null {
  const all = dir < 0 ? [NO_PADDING, ...frames] : frames;
  const ahead = all.filter((f) => (dir > 0 ? f[side] > pad[side] : f[side] < pad[side]));
  if (!ahead.length) return null;
  const target =
    dir > 0 ? Math.min(...ahead.map((f) => f[side])) : Math.max(...ahead.map((f) => f[side]));
  return ahead
    .filter((f) => f[side] === target)
    .reduce((a, b) =>
      frameDistance(pad, b, width, height) < frameDistance(pad, a, width, height) ? b : a,
    );
}

/** Draws the strokes onto a 2D context; `paint` and `clear` are the fill for brush and eraser. */
function drawStrokes(
  ctx: CanvasRenderingContext2D,
  strokes: MaskStroke[],
  paint: string,
  eraseMode: "cut" | string,
) {
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  for (const s of strokes) {
    const erase = s.tool === "eraser";
    ctx.globalCompositeOperation = erase && eraseMode === "cut" ? "destination-out" : "source-over";
    const colour = erase && eraseMode !== "cut" ? eraseMode : paint;
    ctx.strokeStyle = colour;
    ctx.fillStyle = colour;
    if (s.tool === "rect") {
      const [a, b] = s.points;
      if (!a || !b) continue;
      ctx.fillRect(
        Math.min(a.x, b.x),
        Math.min(a.y, b.y),
        Math.abs(b.x - a.x),
        Math.abs(b.y - a.y),
      );
      continue;
    }
    if (!s.points.length) continue;
    ctx.lineWidth = s.size;
    ctx.beginPath();
    s.points.forEach((pt, i) => (i ? ctx.lineTo(pt.x, pt.y) : ctx.moveTo(pt.x, pt.y)));
    if (s.points.length === 1) ctx.lineTo(s.points[0]!.x + 0.1, s.points[0]!.y);
    ctx.stroke();
  }
  ctx.globalCompositeOperation = "source-over";
}

/**
 * The mask as a PNG data URL at the image's size: white where the image should change, black
 * elsewhere (what inpainting models expect). `null` without a canvas (server, tests).
 */
export function renderMask(strokes: MaskStroke[], width: number, height: number): string | null {
  if (typeof document === "undefined") return null;
  const c = document.createElement("canvas");
  c.width = width;
  c.height = height;
  const ctx = c.getContext("2d");
  if (!ctx) return null;
  ctx.fillStyle = "#000";
  ctx.fillRect(0, 0, width, height);
  drawStrokes(ctx, strokes, "#fff", "#000");
  try {
    return c.toDataURL("image/png");
  } catch {
    return null;
  }
}

/* ════════ MaskEditor ════════ */

export function MaskEditor(p: MaskEditorProps) {
  const t = useStrings(CREATOR_EDIT_STRINGS);
  const { formatNumber, formatPercent } = useFormat();
  const uid = useId("mask");
  const modes = p.modes ?? ["inpaint", "outpaint"];
  const [mode, setMode] = useControlled<MaskMode>(
    p.mode,
    p.defaultMode ?? modes[0]!,
    p.onModeChange,
  );
  const [prompt, setPrompt] = useControlled(p.prompt, p.defaultPrompt ?? "", p.onPromptChange);
  const [tool, setTool] = useControlled<MaskTool>(p.tool, p.defaultTool ?? "brush", p.onToolChange);
  const minBrush = p.minBrushSize ?? 4;
  const maxBrush = p.maxBrushSize ?? 160;
  const [brush, setBrush] = useControlled(
    p.brushSize,
    p.defaultBrushSize ?? 40,
    p.onBrushSizeChange,
  );
  const [natural, setNatural] = React.useState<{ w: number; h: number } | null>(
    p.width && p.height ? { w: p.width, h: p.height } : null,
  );
  // frame presets: the built-in ones, or the app's own (`outpaintPresets`), in image pixels
  const custom = p.outpaintPresets;
  const maxPad = custom
    ? Math.max(p.maxPadding ?? 1, ...custom.flatMap((c) => SIDES.map((k) => c.frame[k])))
    : (p.maxPadding ?? 1);
  const presetChips: { id: string; label: string }[] = custom
    ? custom.map((c) => ({ id: c.id, label: c.label }))
    : (p.presets ?? BUILT_IN_PRESETS).map((pr) => ({ id: pr, label: t.maskPresets[pr] ?? pr }));
  const presetPads = (w: number, h: number): Record<string, OutpaintPadding> =>
    Object.fromEntries(
      custom
        ? custom.map((c) => [c.id, clampPadding(framePadding(c.frame, w, h), w, h, maxPad)])
        : (p.presets ?? BUILT_IN_PRESETS).map((pr) => [
            pr,
            clampPadding(outpaintPreset(pr, w, h), w, h, maxPad),
          ]),
    );
  const presetOf = (v: OutpaintPadding, w: number, h: number) => {
    const pads = presetPads(w, h);
    return presetChips.find((c) => pads[c.id] && samePadding(pads[c.id]!, v))?.id;
  };
  const [padding, setPadding] = useControlled<OutpaintPadding>(
    p.padding,
    p.defaultPadding ?? { top: 0, right: 0, bottom: 0, left: 0 },
    // the preset id comes along only when presets are the app's own or snap
    p.onPaddingChange && (custom || p.snapToPresets)
      ? (v) => p.onPaddingChange!(v, natural ? presetOf(v, natural.w, natural.h) : undefined)
      : p.onPaddingChange,
  );
  const [hist, setHist] = React.useState<MaskHistory>(() => ({
    past: [],
    present: p.strokes ?? p.defaultStrokes ?? [],
    future: [],
  }));
  // a controlled mask follows its prop; undo and redo still work on top of it
  React.useEffect(() => {
    if (p.strokes) setHist((h) => maskHistory(h, { type: "set", strokes: p.strokes! }));
  }, [p.strokes]);
  const dispatch = (a: MaskHistoryAction) => {
    const next = maskHistory(hist, a);
    if (next === hist) return;
    setHist(next);
    p.onStrokesChange?.(next.present);
  };
  const strokes = hist.present;

  const canvasRef = React.useRef<HTMLCanvasElement | null>(null);
  const cursorRef = React.useRef<HTMLSpanElement | null>(null);
  const drawing = React.useRef<MaskStroke | null>(null);
  const [coverage, setCoverage] = React.useState<number | null>(null);
  const [busy, setBusy] = React.useState(false);
  const pending = p.busy || busy;

  const redraw = React.useCallback(() => {
    const c = canvasRef.current;
    const ctx = c?.getContext?.("2d");
    if (!c || !ctx) return;
    ctx.clearRect(0, 0, c.width, c.height);
    const paint = getComputedStyle(c).getPropertyValue("--mask-paint").trim() || "currentColor";
    drawStrokes(ctx, drawing.current ? [...strokes, drawing.current] : strokes, paint, "cut");
  }, [strokes]);
  React.useEffect(() => {
    redraw();
  }, [redraw, natural, mode]);

  // the share of the image the mask covers, sampled after each change (for the status line)
  React.useEffect(() => {
    if (!natural || !strokes.length) {
      setCoverage(strokes.length ? null : 0);
      return;
    }
    const c = canvasRef.current;
    const ctx = c?.getContext?.("2d");
    if (!c || !ctx) return setCoverage(null);
    try {
      const data = ctx.getImageData(0, 0, c.width, c.height).data;
      let on = 0;
      let all = 0;
      for (let i = 3; i < data.length; i += 4 * 16) {
        all++;
        if (data[i]! > 0) on++;
      }
      setCoverage(all ? on / all : 0);
    } catch {
      setCoverage(null);
    }
  }, [strokes, natural]);

  const exportMask = React.useCallback(
    () => (natural ? renderMask(strokes, natural.w, natural.h) : null),
    [strokes, natural],
  );
  React.useImperativeHandle(p.ref, (): MaskEditorHandle => ({
    toDataURL: exportMask,
    toBlob: async () => {
      const url = exportMask();
      if (!url) return null;
      return (await fetch(url)).blob();
    },
    undo: () => dispatch({ type: "undo" }),
    redo: () => dispatch({ type: "redo" }),
    clear: () => dispatch({ type: "clear" }),
  }));

  /* pointer painting: single finger or mouse; the canvas alone takes touch-action: none */
  const toImage = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const c = e.currentTarget;
    const r = c.getBoundingClientRect();
    return {
      x: ((e.clientX - r.left) / (r.width || 1)) * c.width,
      y: ((e.clientY - r.top) / (r.height || 1)) * c.height,
      scale: c.width / (r.width || 1),
    };
  };
  const moveCursor = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const el = cursorRef.current;
    if (!el) return;
    const r = e.currentTarget.getBoundingClientRect();
    el.style.transform = `translate(${e.clientX - r.left}px, ${e.clientY - r.top}px)`;
    el.dataset.on = tool === "rect" ? "" : "on";
  };
  const onDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (e.button > 0 || pending) return;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    const pt = toImage(e);
    drawing.current =
      tool === "rect"
        ? {
            tool: "rect",
            size: 0,
            points: [
              { x: pt.x, y: pt.y },
              { x: pt.x, y: pt.y },
            ],
          }
        : { tool, size: brush * pt.scale, points: [{ x: pt.x, y: pt.y }] };
    redraw();
  };
  const onMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    moveCursor(e);
    const d = drawing.current;
    if (!d) return;
    const pt = toImage(e);
    if (d.tool === "rect") d.points[1] = { x: pt.x, y: pt.y };
    else d.points.push({ x: pt.x, y: pt.y });
    redraw();
  };
  const onUp = () => {
    const d = drawing.current;
    drawing.current = null;
    if (!d) return;
    if (d.tool === "rect") {
      const [a, b] = d.points;
      if (!a || !b || Math.abs(a.x - b.x) < 2 || Math.abs(a.y - b.y) < 2) return redraw();
    }
    dispatch({ type: "add", stroke: d });
  };

  const sizes = (dir: number) => setBrush(clamp(brush + dir * 4, minBrush, maxBrush));
  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    if (target.closest("textarea, input, select, [contenteditable='true']")) return;
    const mod = e.metaKey || e.ctrlKey;
    const k = e.key.toLowerCase();
    if (mod && k === "z") {
      e.preventDefault();
      dispatch({ type: e.shiftKey ? "redo" : "undo" });
    } else if (mod && k === "y") {
      e.preventDefault();
      dispatch({ type: "redo" });
    } else if (mod || e.altKey || mode !== "inpaint") return;
    else if (k === "b") setTool("brush");
    else if (k === "e") setTool("eraser");
    else if (k === "r") setTool("rect");
    else if (e.key === "[") sizes(-1);
    else if (e.key === "]") sizes(1);
    else return;
    e.preventDefault();
  };

  const pad = natural ? clampPadding(padding, natural.w, natural.h, maxPad) : padding;
  const padded = natural
    ? { w: natural.w + pad.left + pad.right, h: natural.h + pad.top + pad.bottom }
    : null;
  const hasPadding = pad.top + pad.right + pad.bottom + pad.left > 0;
  const snap = !!p.snapToPresets;
  const activePreset = natural ? presetOf(pad, natural.w, natural.h) : undefined;
  const ready =
    !!prompt.trim() && (mode === "inpaint" ? strokes.length > 0 : hasPadding) && !pending;

  const submit = async () => {
    if (!ready || !p.onSubmit) return;
    const r = p.onSubmit({
      mode,
      prompt: prompt.trim(),
      mask: mode === "inpaint" ? (exportMask() ?? undefined) : undefined,
      strokes: mode === "inpaint" ? strokes : undefined,
      padding: mode === "outpaint" ? pad : undefined,
      size: padded ? { width: padded.w, height: padded.h } : undefined,
      ...(mode === "outpaint" && activePreset && (custom || snap) ? { preset: activePreset } : {}),
    });
    if (r && typeof (r as Promise<unknown>).then === "function") {
      setBusy(true);
      try {
        await r;
      } finally {
        setBusy(false);
      }
    }
  };

  /* outpaint: drag a side, or move it with the arrow keys while its handle has focus */
  const side = (s: keyof OutpaintPadding, delta: number) => {
    if (!natural) return;
    setPadding(clampPadding({ ...pad, [s]: pad[s] + delta }, natural.w, natural.h, maxPad));
  };
  const frameRef = React.useRef<HTMLDivElement | null>(null);
  const dragSide = React.useRef<{
    s: keyof OutpaintPadding;
    x: number;
    y: number;
    start: number;
  } | null>(null);
  const handle = (s: keyof OutpaintPadding) => {
    const base = s === "top" || s === "bottom" ? (natural?.h ?? 1) : (natural?.w ?? 1);
    const share = formatPercent((pad[s] / base) * 100);
    return (
      <button
        key={s}
        type="button"
        className={cx("tf-mask-handle", "is-" + s)}
        aria-label={t.maskExtendSide(t.maskSides[s] ?? s, formatNumber(pad[s]), share)}
        aria-keyshortcuts="ArrowUp ArrowDown ArrowLeft ArrowRight"
        disabled={pending}
        onKeyDown={(e) => {
          const step = (e.shiftKey ? 0.1 : 0.02) * base;
          const grow: Record<string, Record<keyof OutpaintPadding, number>> = {
            ArrowUp: { top: 1, bottom: -1, left: 0, right: 0 },
            ArrowDown: { top: -1, bottom: 1, left: 0, right: 0 },
            ArrowLeft: { top: 0, bottom: 0, left: 1, right: -1 },
            ArrowRight: { top: 0, bottom: 0, left: -1, right: 1 },
          };
          const g = grow[e.key]?.[s];
          if (!g) return;
          e.preventDefault();
          if (snap && natural) {
            const pads = presetPads(natural.w, natural.h);
            const next = stepFrame(
              pad,
              Object.values(pads),
              s,
              g > 0 ? 1 : -1,
              natural.w,
              natural.h,
            );
            if (next) setPadding(next);
            return;
          }
          side(s, g * step);
        }}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture?.(e.pointerId);
          dragSide.current = { s, x: e.clientX, y: e.clientY, start: pad[s] };
        }}
        onPointerMove={(e) => {
          const d = dragSide.current;
          const frame = frameRef.current;
          if (!d || !frame || !padded) return;
          const scale = padded.w / (frame.getBoundingClientRect().width || 1);
          const dx = (e.clientX - d.x) * scale;
          const dy = (e.clientY - d.y) * scale;
          const delta = d.s === "top" ? -dy : d.s === "bottom" ? dy : d.s === "left" ? -dx : dx;
          setPadding(
            clampPadding({ ...pad, [d.s]: d.start + delta * 2 }, natural!.w, natural!.h, maxPad),
          );
        }}
        onPointerUp={() => {
          const dragged = dragSide.current;
          dragSide.current = null;
          // snapping: a dragged side settles on the nearest preset (or on no extension)
          if (snap && dragged && natural) {
            const next = nearestFrame(
              pad,
              Object.values(presetPads(natural.w, natural.h)),
              natural.w,
              natural.h,
            );
            if (!samePadding(next, pad)) setPadding(next);
          }
        }}
        onPointerCancel={() => (dragSide.current = null)}
      >
        <span className="tf-mask-handle-grip" aria-hidden />
      </button>
    );
  };

  const presetNote =
    (custom || snap) && activePreset
      ? " " +
        t.maskPresetActive(presetChips.find((c) => c.id === activePreset)?.label ?? activePreset)
      : "";
  const status =
    mode === "outpaint"
      ? natural && hasPadding
        ? t.maskNewSize(formatNumber(padded!.w), formatNumber(padded!.h)) + presetNote
        : t.maskNoPadding
      : !strokes.length
        ? t.maskEmpty
        : coverage != null
          ? t.maskCoverage(formatPercent(Math.max(1, Math.round(coverage * 100))))
          : t.maskStrokes(strokes.length);

  const helpId = uid + "-help";
  const promptLabel = p.promptLabel ?? (mode === "outpaint" ? t.maskPromptOutpaint : t.maskPrompt);

  const img = (
    <img
      className="tf-mask-img"
      src={p.src}
      alt={p.alt}
      draggable={false}
      onLoad={(e) => {
        const el = e.currentTarget;
        if (el.naturalWidth && el.naturalHeight)
          setNatural({ w: el.naturalWidth, h: el.naturalHeight });
      }}
    />
  );

  return (
    <div
      className={cx("tf-mask", "is-" + mode, pending && "busy", p.className)}
      style={p.style}
      onKeyDown={onKeyDown}
    >
      {modes.length > 1 && (
        <Segmented
          className="tf-mask-modes"
          block
          label={t.maskMode}
          value={mode}
          onChange={(v) => setMode(v as MaskMode)}
          options={[
            { value: "inpaint", label: t.maskInpaint, icon: "maskBrush" },
            { value: "outpaint", label: t.maskOutpaint, icon: "outpaint" },
          ]}
        />
      )}
      {mode === "inpaint" ? (
        <div className="tf-mask-stage">
          <div className="tf-mask-pic">
            {img}
            {natural && (
              <canvas
                ref={canvasRef}
                className={cx("tf-mask-canvas", "tool-" + tool)}
                width={natural.w}
                height={natural.h}
                role="img"
                aria-label={t.maskCanvas(status)}
                aria-describedby={helpId}
                onPointerDown={onDown}
                onPointerMove={onMove}
                onPointerUp={onUp}
                onPointerCancel={onUp}
                onPointerLeave={() => {
                  if (cursorRef.current) cursorRef.current.dataset.on = "";
                }}
              />
            )}
            <span
              ref={cursorRef}
              className={cx("tf-mask-cursor", tool === "eraser" && "eraser")}
              style={{ "--brush": brush + "px" } as React.CSSProperties}
              aria-hidden
            />
          </div>
        </div>
      ) : (
        <div className="tf-mask-stage">
          <div
            ref={frameRef}
            className="tf-mask-frame"
            style={
              padded
                ? ({ aspectRatio: `${padded.w} / ${padded.h}` } as React.CSSProperties)
                : undefined
            }
          >
            <div
              className="tf-mask-inner"
              style={
                padded
                  ? {
                      left: (pad.left / padded.w) * 100 + "%",
                      top: (pad.top / padded.h) * 100 + "%",
                      width: (natural!.w / padded.w) * 100 + "%",
                      height: (natural!.h / padded.h) * 100 + "%",
                    }
                  : undefined
              }
            >
              {img}
            </div>
            {natural && (["top", "right", "bottom", "left"] as const).map(handle)}
            {natural &&
              (["top", "right", "bottom", "left"] as const).map((s) =>
                pad[s] > 0 ? (
                  <span key={s} className={cx("tf-mask-handle-val", "is-" + s)} aria-hidden>
                    {formatPercent(
                      (pad[s] / (s === "top" || s === "bottom" ? natural.h : natural.w)) * 100,
                    )}
                  </span>
                ) : null,
              )}
          </div>
        </div>
      )}

      <p id={helpId} className="tf-mask-status" aria-live="polite">
        {status}
      </p>

      {mode === "inpaint" ? (
        <div className="tf-mask-tools" role="toolbar" aria-label={t.maskTools}>
          <div className="tf-mask-group">
            {(
              [
                ["brush", "maskBrush", t.maskBrush, "B"],
                ["eraser", "eraser", t.maskEraser, "E"],
                ["rect", "squareDashed", t.maskRect, "R"],
              ] as [MaskTool, IconName, string, string][]
            ).map(([id, icon, label, key]) => (
              <IconButton
                key={id}
                icon={icon}
                label={`${label} (${key})`}
                variant={tool === id ? "solid" : "ghost"}
                aria-pressed={tool === id}
                aria-keyshortcuts={key}
                onClick={() => setTool(id)}
              />
            ))}
          </div>
          <Slider
            className="tf-mask-size"
            label={t.maskBrushSize}
            min={minBrush}
            max={maxBrush}
            step={2}
            value={brush}
            onChange={setBrush}
            format={(n) => t.maskPx(formatNumber(n))}
            marks={false}
          />
          <div className="tf-mask-group">
            <IconButton
              icon="undo"
              label={t.maskUndo}
              variant="ghost"
              aria-keyshortcuts="Control+Z Meta+Z"
              disabled={!hist.past.length || pending}
              onClick={() => dispatch({ type: "undo" })}
            />
            <IconButton
              icon="redo"
              label={t.maskRedo}
              variant="ghost"
              aria-keyshortcuts="Control+Shift+Z Meta+Shift+Z"
              disabled={!hist.future.length || pending}
              onClick={() => dispatch({ type: "redo" })}
            />
            <IconButton
              icon="trash"
              label={t.maskClear}
              variant="ghost"
              disabled={!strokes.length || pending}
              onClick={() => dispatch({ type: "clear" })}
            />
          </div>
          <div className="tf-mask-regions" role="group" aria-label={t.maskQuickAreas}>
            <span className="tf-mask-regions-label" aria-hidden>
              {t.maskQuickAreas}
            </span>
            {(["all", "top", "bottom", "left", "right", "center"] as const).map((r) => (
              <button
                key={r}
                type="button"
                className="tf-chip"
                disabled={!natural || pending}
                onClick={() =>
                  natural && dispatch({ type: "add", stroke: maskRegion(r, natural.w, natural.h) })
                }
              >
                {t.maskRegions[r] ?? r}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="tf-mask-tools" role="group" aria-label={t.maskFramePresets}>
          <div className="tf-mask-regions">
            {presetChips.map((pr) => (
              <button
                key={pr.id}
                type="button"
                className="tf-chip"
                disabled={!natural || pending}
                aria-pressed={custom || snap ? activePreset === pr.id : undefined}
                onClick={() => {
                  const pads = natural && presetPads(natural.w, natural.h);
                  if (pads && pads[pr.id]) setPadding(pads[pr.id]!);
                }}
              >
                {pr.label}
              </button>
            ))}
            <button
              type="button"
              className="tf-chip"
              disabled={!hasPadding || pending}
              onClick={() => setPadding({ top: 0, right: 0, bottom: 0, left: 0 })}
            >
              {t.maskResetFrame}
            </button>
          </div>
        </div>
      )}

      <Textarea
        className="tf-mask-prompt"
        label={promptLabel}
        placeholder={
          p.promptPlaceholder ??
          (mode === "outpaint" ? t.maskPromptOutpaintPlaceholder : t.maskPromptPlaceholder)
        }
        rows={2}
        value={prompt}
        disabled={pending}
        onChange={(e) => setPrompt(e.target.value)}
      />
      <p className="tf-mask-keys">
        {mode === "inpaint" ? t.maskKeys : snap ? t.maskSnapKeys : t.maskOutpaintKeys}
      </p>

      {(p.onSubmit || p.onCancel || p.actions) && (
        <div className="tf-mask-actions">
          {p.actions}
          {p.onCancel && (
            <Button variant="secondary" onClick={p.onCancel} disabled={pending}>
              {p.cancelLabel ?? t.maskCancel}
            </Button>
          )}
          {p.onSubmit && (
            <Button icon="sparkle" onClick={() => void submit()} disabled={!ready}>
              {pending ? t.maskWorking : (p.submitLabel ?? t.maskApply)}
            </Button>
          )}
        </div>
      )}
    </div>
  );
}

/* ════════ OverlayEditor ════════ */

const DEFAULT_OVERLAY: OverlayTransform = { x: 0.5, y: 0.5, scale: 0.25, rotation: 0, opacity: 1 };

/**
 * Keeps a transform inside its limits: centre on the image, 2–200 % wide, −180…180°; and, when
 * given, `squash` 0.1–1 and `tilt` −90…90°.
 */
export function clampOverlay(v: OverlayTransform): OverlayTransform {
  let rot = ((((v.rotation + 180) % 360) + 360) % 360) - 180;
  if (rot === -180) rot = 180;
  const out: OverlayTransform = {
    x: clamp(v.x, 0, 1),
    y: clamp(v.y, 0, 1),
    scale: clamp(v.scale, 0.02, 2),
    rotation: Math.round(rot * 10) / 10,
    opacity: clamp(v.opacity, 0, 1),
  };
  if (v.squash != null) out.squash = Math.round(clamp(v.squash, 0.1, 1) * 1000) / 1000;
  if (v.tilt != null) out.tilt = Math.round(clamp(v.tilt, -90, 90) * 10) / 10;
  return out;
}

/**
 * The CSS transform that draws `squash` and `tilt` on the overlay (empty when flat):
 * `rotate(tilt) scaleY(squash) rotate(−tilt)` shortens the overlay along the axis turned `tilt`
 * degrees from its vertical, so a round dial becomes the ellipse of a face turned away.
 */
export function overlayPerspective(v: Pick<OverlayTransform, "squash" | "tilt">): string {
  const squash = v.squash ?? 1;
  const tilt = v.tilt ?? 0;
  if (squash === 1) return "";
  return tilt ? `rotate(${tilt}deg) scaleY(${squash}) rotate(${-tilt}deg)` : `scaleY(${squash})`;
}

/** The transform after a key on the overlay (arrows move, + − scale, [ ] rotate; Shift: more). */
export function overlayKey(
  v: OverlayTransform,
  key: string,
  shift = false,
): OverlayTransform | null {
  const move = shift ? 0.05 : 0.005;
  const grow = shift ? 1.1 : 1.02;
  const turn = shift ? 15 : 1;
  const next: Record<string, Partial<OverlayTransform>> = {
    ArrowLeft: { x: v.x - move },
    ArrowRight: { x: v.x + move },
    ArrowUp: { y: v.y - move },
    ArrowDown: { y: v.y + move },
    "+": { scale: v.scale * grow },
    "=": { scale: v.scale * grow },
    "-": { scale: v.scale / grow },
    _: { scale: v.scale / grow },
    "[": { rotation: v.rotation - turn },
    "]": { rotation: v.rotation + turn },
    "{": { rotation: v.rotation - turn },
    "}": { rotation: v.rotation + turn },
  };
  const n = next[key];
  return n ? clampOverlay({ ...v, ...n }) : null;
}

export function OverlayEditor(p: OverlayEditorProps) {
  const t = useStrings(CREATOR_EDIT_STRINGS);
  const { formatPercent, formatNumber } = useFormat();
  const uid = useId("ovl");
  const initial = clampOverlay({ ...DEFAULT_OVERLAY, ...p.defaultValue });
  const [value, setValue] = useControlled<OverlayTransform>(
    p.value ? clampOverlay(p.value) : undefined,
    initial,
    p.onChange,
  );
  const set = (n: Partial<OverlayTransform>) => setValue(clampOverlay({ ...value, ...n }));
  const [ratio, setRatio] = React.useState(1);
  const [imgRatio, setImgRatio] = React.useState<number | null>(null);
  const stage = React.useRef<HTMLDivElement | null>(null);
  const drag = React.useRef<
    | { kind: "move"; x: number; y: number; start: OverlayTransform }
    | {
        kind: "scale" | "rotate";
        cx: number;
        cy: number;
        start: OverlayTransform;
        d0: number;
        a0: number;
      }
    | null
  >(null);
  const [busy, setBusy] = React.useState(false);
  const pending = p.busy || busy;

  const threshold = p.reviewThreshold ?? 0.7;
  const low = p.confidence != null && p.confidence < threshold;
  const review = !!p.needsReview || low;

  const centre = () => {
    const r = stage.current!.getBoundingClientRect();
    return { r, cx: r.left + value.x * r.width, cy: r.top + value.y * r.height };
  };
  const startMove = (e: React.PointerEvent<HTMLElement>) => {
    if (pending || e.button > 0) return;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    drag.current = { kind: "move", x: e.clientX, y: e.clientY, start: value };
  };
  const startHandle = (kind: "scale" | "rotate") => (e: React.PointerEvent<HTMLElement>) => {
    if (pending || e.button > 0) return;
    e.stopPropagation();
    e.currentTarget.setPointerCapture?.(e.pointerId);
    const { cx, cy } = centre();
    drag.current = {
      kind,
      cx,
      cy,
      start: value,
      d0: Math.hypot(e.clientX - cx, e.clientY - cy) || 1,
      a0: Math.atan2(e.clientY - cy, e.clientX - cx),
    };
  };
  const onMove = (e: React.PointerEvent<HTMLElement>) => {
    const d = drag.current;
    if (!d || !stage.current) return;
    const r = stage.current.getBoundingClientRect();
    if (d.kind === "move")
      set({
        x: d.start.x + (e.clientX - d.x) / (r.width || 1),
        y: d.start.y + (e.clientY - d.y) / (r.height || 1),
      });
    else if (d.kind === "scale")
      set({ scale: (d.start.scale * Math.hypot(e.clientX - d.cx, e.clientY - d.cy)) / d.d0 });
    else {
      const a = Math.atan2(e.clientY - d.cy, e.clientX - d.cx);
      let deg = d.start.rotation + ((a - d.a0) * 180) / Math.PI;
      if (e.shiftKey) deg = Math.round(deg / 15) * 15;
      set({ rotation: deg });
    }
  };
  const end = () => (drag.current = null);

  const describe =
    t.overlayPosition(
      formatPercent(Math.round(value.x * 100)),
      formatPercent(Math.round(value.y * 100)),
      formatPercent(Math.round(value.scale * 100)),
      formatNumber(Math.round(value.rotation)),
    ) +
    (p.perspective
      ? ", " +
        t.overlayPerspective(
          formatPercent(Math.round((value.squash ?? 1) * 100)),
          formatNumber(Math.round(value.tilt ?? 0)),
        )
      : "");
  const showOpacity = p.showOpacity ?? true;
  const artOpacity = showOpacity ? value.opacity : clamp(p.previewOpacity ?? 1, 0, 1);
  const perspectiveTransform = overlayPerspective(value);

  const apply = async () => {
    if (!p.onApply) return;
    const r = p.onApply(value);
    if (r && typeof (r as Promise<unknown>).then === "function") {
      setBusy(true);
      try {
        await r;
      } finally {
        setBusy(false);
      }
    }
  };

  return (
    <div className={cx("tf-overlayed", review && "review", p.className)} style={p.style}>
      <div className="tf-overlayed-head">
        {p.confidence != null && (
          <Badge tone={low ? "warning" : "success"} dot>
            {t.overlayConfidence(formatPercent(Math.round(p.confidence * 100)))}
          </Badge>
        )}
        {review && (
          <Badge tone="signal" dot>
            {t.overlayNeedsReview}
          </Badge>
        )}
        {review && p.reviewReason && <span className="tf-overlayed-reason">{p.reviewReason}</span>}
      </div>
      <div className="tf-overlayed-stage">
        <div
          ref={stage}
          className="tf-overlayed-pic"
          style={imgRatio ? ({ aspectRatio: String(imgRatio) } as React.CSSProperties) : undefined}
          onPointerMove={onMove}
          onPointerUp={end}
          onPointerCancel={end}
        >
          <img
            className="tf-overlayed-img"
            src={p.src}
            alt={p.alt}
            draggable={false}
            onLoad={(e) => {
              const el = e.currentTarget;
              if (el.naturalWidth && el.naturalHeight)
                setImgRatio(el.naturalWidth / el.naturalHeight);
            }}
          />
          <div
            className={cx("tf-overlayed-box", pending && "busy")}
            style={
              {
                left: value.x * 100 + "%",
                top: value.y * 100 + "%",
                width: value.scale * 100 + "%",
                aspectRatio: String(ratio),
                transform: `translate(-50%, -50%) rotate(${value.rotation}deg)`,
              } as React.CSSProperties
            }
            tabIndex={pending ? -1 : 0}
            role="group"
            aria-roledescription={t.overlayRole}
            aria-label={`${p.overlayAlt || t.overlayRole}: ${describe}`}
            aria-describedby={uid + "-keys"}
            onPointerDown={startMove}
            onKeyDown={(e) => {
              if (pending) return;
              const n = overlayKey(value, e.key, e.shiftKey);
              if (!n) return;
              e.preventDefault();
              setValue(n);
            }}
          >
            <img
              className="tf-overlayed-art"
              src={p.overlay}
              alt=""
              draggable={false}
              style={
                perspectiveTransform
                  ? { opacity: artOpacity, transform: perspectiveTransform }
                  : { opacity: artOpacity }
              }
              onLoad={(e) => {
                const el = e.currentTarget;
                if (el.naturalWidth && el.naturalHeight)
                  setRatio(el.naturalWidth / el.naturalHeight);
              }}
            />
            <span className="tf-overlayed-rot" onPointerDown={startHandle("rotate")} aria-hidden>
              <Icon name="rotateCw" size={12} />
            </span>
            <span className="tf-overlayed-scale" onPointerDown={startHandle("scale")} aria-hidden />
          </div>
        </div>
      </div>
      <p id={uid + "-keys"} className="tf-mask-keys">
        {t.overlayKeys}
      </p>
      <div className="tf-overlayed-controls">
        <Slider
          label={t.overlaySize}
          min={2}
          max={200}
          value={Math.round(value.scale * 100)}
          onChange={(n) => set({ scale: n / 100 })}
          format={(n) => formatPercent(n)}
          marks={false}
        />
        <Slider
          label={t.overlayRotation}
          min={-180}
          max={180}
          value={Math.round(value.rotation)}
          onChange={(n) => set({ rotation: n })}
          format={(n) => t.overlayDegrees(formatNumber(n))}
          marks={false}
        />
        {showOpacity && (
          <Slider
            label={t.overlayOpacity}
            min={0}
            max={100}
            value={Math.round(value.opacity * 100)}
            onChange={(n) => set({ opacity: n / 100 })}
            format={(n) => formatPercent(n)}
            marks={false}
          />
        )}
        {p.perspective && (
          <>
            <Slider
              label={t.overlaySquash}
              min={10}
              max={100}
              value={Math.round((value.squash ?? 1) * 100)}
              onChange={(n) => set({ squash: n / 100 })}
              format={(n) => formatPercent(n)}
              marks={false}
            />
            <Slider
              label={t.overlayTilt}
              min={-90}
              max={90}
              value={Math.round(value.tilt ?? 0)}
              onChange={(n) => set({ tilt: n })}
              format={(n) => t.overlayDegrees(formatNumber(n))}
              marks={false}
            />
          </>
        )}
      </div>
      <div className="tf-mask-actions">
        {p.actions}
        <Button
          variant="secondary"
          icon="refresh"
          disabled={pending}
          onClick={() => {
            setValue(initial);
            p.onReset?.();
          }}
        >
          {t.overlayReset}
        </Button>
        {p.onApply && (
          <Button icon="check" onClick={() => void apply()} disabled={pending}>
            {pending ? t.maskWorking : (p.applyLabel ?? t.overlayApply)}
          </Button>
        )}
      </div>
    </div>
  );
}

/* ════════ JobTray ════════ */

const ACTIVE = new Set<CreatorJob["status"]>(["queued", "running"]);
const STATUS_ICON: Record<CreatorJob["status"], IconName> = {
  queued: "clock",
  running: "refresh",
  done: "check",
  failed: "alertTriangle",
  cancelled: "ban",
};

function JobRow({
  job,
  onCancel,
  onRetry,
  onDismiss,
  currency,
  Link,
}: {
  job: CreatorJob;
  onCancel?: (id: string) => void;
  onRetry?: (id: string) => void;
  onDismiss?: (id: string) => void;
  currency: string;
  Link: React.ElementType;
}) {
  const t = useStrings(CREATOR_EDIT_STRINGS);
  const { formatMoney, formatPercent } = useFormat();
  const active = ACTIVE.has(job.status);
  const pct = job.progress != null ? Math.round(clamp(job.progress, 0, 1) * 100) : null;
  const title = job.href ? (
    <Link href={job.href} className="tf-job-title">
      {job.title}
    </Link>
  ) : (
    <span className="tf-job-title">{job.title}</span>
  );
  const line =
    job.status === "failed"
      ? job.error || t.jobStatus.failed
      : job.status === "running"
        ? job.step || t.jobStatus.running
        : t.jobStatus[job.status];
  return (
    <li className={cx("tf-job", "is-" + job.status)}>
      {job.thumbnail ? (
        <img className="tf-job-thumb" src={job.thumbnail} alt="" />
      ) : (
        <span className={cx("tf-job-icon", job.status === "running" && "spin")} aria-hidden>
          <Icon name={STATUS_ICON[job.status]} size={14} />
        </span>
      )}
      <div className="tf-job-body">
        <div className="tf-job-top">
          {title}
          {job.cost != null && (
            <span className="tf-job-cost" title={t.jobCostHint}>
              {t.jobCost(formatMoney(job.cost, job.currency ?? currency))}
            </span>
          )}
        </div>
        {job.subtitle && <span className="tf-job-sub">{job.subtitle}</span>}
        <span className="tf-job-line">
          <span className="tf-sr-only">{t.jobStatus[job.status]}: </span>
          {line}
          {pct != null && job.status === "running" && (
            <span className="tf-job-pct">{formatPercent(pct)}</span>
          )}
        </span>
        {job.status === "running" && (
          <span
            className={cx("tf-job-bar", pct == null && "indeterminate")}
            role="progressbar"
            aria-label={t.jobProgress(job.title)}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={pct ?? undefined}
            aria-valuetext={pct == null ? (job.step ?? t.jobStatus[job.status]) : undefined}
          >
            <span style={pct != null ? { width: pct + "%" } : undefined} />
          </span>
        )}
      </div>
      <div className="tf-job-actions">
        {active && onCancel && job.canCancel !== false && (
          <IconButton
            icon="x"
            size="sm"
            variant="ghost"
            label={t.jobCancel(job.title)}
            onClick={() => onCancel(job.id)}
          />
        )}
        {job.status === "failed" && onRetry && job.canRetry !== false && (
          <IconButton
            icon="refresh"
            size="sm"
            variant="ghost"
            label={t.jobRetry(job.title)}
            onClick={() => onRetry(job.id)}
          />
        )}
        {!active && onDismiss && (
          <IconButton
            icon="x"
            size="sm"
            variant="ghost"
            label={t.jobDismiss(job.title)}
            onClick={() => onDismiss(job.id)}
          />
        )}
      </div>
    </li>
  );
}

/** Announces a job that finished or failed since the last render (for screen readers). */
function useJobAnnouncements(jobs: CreatorJob[]): string {
  const t = useStrings(CREATOR_EDIT_STRINGS);
  const prev = React.useRef<Map<string, CreatorJob["status"]> | null>(null);
  const [said, setSaid] = React.useState("");
  React.useEffect(() => {
    const before = prev.current;
    const now = new Map(jobs.map((j) => [j.id, j.status] as const));
    prev.current = now;
    if (!before) return;
    const lines: string[] = [];
    for (const j of jobs) {
      const was = before.get(j.id);
      if (was === j.status || (was && !ACTIVE.has(was))) continue;
      if (j.status === "done") lines.push(t.jobDoneSay(j.title));
      else if (j.status === "failed") lines.push(t.jobFailedSay(j.title));
    }
    if (lines.length) setSaid(lines.join(" "));
  }, [jobs, t]);
  return said;
}

export function JobTray(p: JobTrayProps) {
  const t = useStrings(CREATOR_EDIT_STRINGS);
  const { formatNumber } = useFormat();
  const Link = useLinkAs(p.linkAs);
  const jobs = p.jobs;
  const active = jobs.filter((j) => ACTIVE.has(j.status));
  const failed = jobs.filter((j) => j.status === "failed").length;
  const finished = jobs.length - active.length;
  const said = useJobAnnouncements(jobs);
  const [collapsed, setCollapsed] = useControlled(
    p.collapsed,
    !!p.defaultCollapsed,
    p.onCollapsedChange,
  );
  const listId = useId("jobs");
  const currency = p.currency ?? "EUR";
  const title = p.title ?? t.jobsTitle;
  const running = jobs.filter((j) => j.status === "running").length;
  const queued = active.length - running;
  const summary = active.length
    ? [
        running ? t.jobsRunning(running, formatNumber(running)) : "",
        queued ? t.jobsQueued(queued, formatNumber(queued)) : "",
      ]
        .filter(Boolean)
        .join(", ")
    : failed
      ? t.jobsFailed(failed, formatNumber(failed))
      : jobs.length
        ? t.jobsAllDone
        : t.jobsNone;

  const list = (
    <>
      {jobs.length ? (
        <ul
          className="tf-jobs-list"
          id={listId}
          style={p.maxHeight ? { maxHeight: p.maxHeight } : undefined}
        >
          {jobs.map((j) => (
            <JobRow
              key={j.id}
              job={j}
              onCancel={p.onCancel}
              onRetry={p.onRetry}
              onDismiss={p.onDismiss}
              currency={currency}
              Link={Link}
            />
          ))}
        </ul>
      ) : (
        <p className="tf-jobs-empty" id={listId}>
          {p.emptyText ?? t.jobsEmpty}
        </p>
      )}
      {p.onClearFinished && finished > 0 && (
        <div className="tf-jobs-foot">
          <button type="button" className="tf-linkbtn" onClick={p.onClearFinished}>
            {t.jobsClearFinished}
          </button>
        </div>
      )}
    </>
  );
  const live = (
    <span className="tf-sr-only" aria-live="polite">
      {said}
    </span>
  );

  if (p.variant === "pill") {
    if (!jobs.length && p.hideWhenEmpty) return live;
    return (
      <>
        {live}
        <SheetPopover
          className={p.className}
          style={p.style}
          align={p.align ?? "end"}
          width={360}
          role="dialog"
          label={title}
          open={p.open}
          onOpenChange={p.onOpenChange}
          trigger={({ open, toggle }) => (
            <button
              type="button"
              className={cx(
                "tf-jobpill",
                active.length > 0 && "active",
                failed > 0 && !active.length && "failed",
              )}
              aria-haspopup="dialog"
              aria-expanded={open}
              onClick={toggle}
            >
              <span className={cx("tf-jobpill-icon", active.length > 0 && "spin")} aria-hidden>
                <Icon
                  name={active.length ? "refresh" : failed ? "alertTriangle" : "check"}
                  size={14}
                />
              </span>
              <span className="tf-jobpill-text">{t.jobsPill}</span>{" "}
              {(active.length > 0 || failed > 0) && (
                <span className="tf-jobpill-count">{formatNumber(active.length || failed)}</span>
              )}
              <span className="tf-sr-only">: {summary}</span>
            </button>
          )}
        >
          <div className="tf-jobs in-pop">
            <div className="tf-jobs-head">
              <b>{title}</b>
              <span className="tf-jobs-sum">{summary}</span>
            </div>
            {list}
          </div>
        </SheetPopover>
      </>
    );
  }

  return (
    <section
      className={cx("tf-jobs", collapsed && "collapsed", p.floating && "floating", p.className)}
      style={p.style}
      aria-label={title}
    >
      {live}
      <button
        type="button"
        className="tf-jobs-head as-button"
        aria-expanded={!collapsed}
        aria-controls={listId}
        onClick={() => setCollapsed(!collapsed)}
      >
        <span className={cx("tf-jobpill-icon", active.length > 0 && "spin")} aria-hidden>
          <Icon name={active.length ? "refresh" : failed ? "alertTriangle" : "check"} size={14} />
        </span>
        <b>{title}</b>
        <span className="tf-jobs-sum">{summary}</span>
        <Icon name="chevronDown" size={16} className="tf-jobs-chev" />
      </button>
      {!collapsed && list}
    </section>
  );
}
