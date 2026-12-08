// @vitest-environment jsdom
import * as React from "react";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { UIProvider } from "../provider.js";
import {
  JobTray,
  MaskEditor,
  OverlayEditor,
  clampOverlay,
  clampPadding,
  maskHistory,
  maskRegion,
  outpaintPreset,
  overlayKey,
  overlayPerspective,
  framePadding,
  nearestFrame,
  stepFrame,
  type CreatorJob,
  type MaskHistory,
} from "./index.js";

beforeAll(() => {
  window.matchMedia ??= ((q: string) => ({
    matches: false,
    media: q,
    addEventListener() {},
    removeEventListener() {},
    addListener() {},
    removeListener() {},
    onchange: null,
    dispatchEvent: () => false,
  })) as unknown as typeof window.matchMedia;
  // jsdom has no canvas: the editor then works without drawing
  HTMLCanvasElement.prototype.getContext = (() => null) as never;
});
afterEach(cleanup);

const IMG = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg'/>";

describe("mask maths", () => {
  it("undoes and redoes, and a new stroke drops what an undo set aside", () => {
    const a = maskRegion("top", 100, 80);
    const b = maskRegion("left", 100, 80);
    let h: MaskHistory = { past: [], present: [], future: [] };
    h = maskHistory(h, { type: "add", stroke: a });
    h = maskHistory(h, { type: "add", stroke: b });
    expect(h.present).toEqual([a, b]);
    h = maskHistory(h, { type: "undo" });
    expect(h.present).toEqual([a]);
    expect(h.future).toHaveLength(1);
    h = maskHistory(h, { type: "redo" });
    expect(h.present).toEqual([a, b]);
    h = maskHistory(h, { type: "undo" });
    h = maskHistory(h, { type: "add", stroke: b });
    expect(h.future).toEqual([]);
    h = maskHistory(h, { type: "clear" });
    expect(h.present).toEqual([]);
    h = maskHistory(h, { type: "undo" });
    expect(h.present).toHaveLength(2);
    // nothing to undo or redo returns the same history
    const empty = { past: [], present: [], future: [] };
    expect(maskHistory(empty, { type: "undo" })).toBe(empty);
  });

  it("names regions as rectangles in image pixels", () => {
    expect(maskRegion("center", 200, 100).points).toEqual([
      { x: 50, y: 25 },
      { x: 150, y: 75 },
    ]);
  });

  it("extends the frame to a ratio or zooms out, never cropping", () => {
    expect(outpaintPreset("square", 400, 300)).toEqual({ top: 50, bottom: 50, left: 0, right: 0 });
    expect(outpaintPreset("story", 900, 900)).toEqual({ top: 350, bottom: 350, left: 0, right: 0 });
    expect(outpaintPreset("landscape", 900, 900)).toEqual({
      top: 0,
      bottom: 0,
      left: 350,
      right: 350,
    });
    expect(outpaintPreset("zoom-2", 100, 60)).toEqual({ top: 30, bottom: 30, left: 50, right: 50 });
    expect(clampPadding({ top: -5, right: 500, bottom: 10.4, left: 20 }, 100, 50, 1)).toEqual({
      top: 0,
      right: 100,
      bottom: 10,
      left: 20,
    });
  });
});

describe("overlay maths", () => {
  const v = { x: 0.5, y: 0.5, scale: 0.2, rotation: 179, opacity: 1 };
  it("moves, scales and turns by key, Shift for bigger steps", () => {
    expect(overlayKey(v, "ArrowRight")!.x).toBeCloseTo(0.505);
    expect(overlayKey(v, "ArrowUp", true)!.y).toBeCloseTo(0.45);
    expect(overlayKey(v, "+")!.scale).toBeCloseTo(0.204);
    expect(overlayKey(v, "]", true)!.rotation).toBe(-166);
    expect(overlayKey(v, "x")).toBeNull();
  });
  it("keeps the transform within its limits", () => {
    expect(clampOverlay({ x: -1, y: 2, scale: 9, rotation: -540, opacity: 3 })).toEqual({
      x: 0,
      y: 1,
      scale: 2,
      rotation: 180,
      opacity: 1,
    });
  });
});

describe("MaskEditor", () => {
  it("builds a mask from quick areas, undoes by key and submits it", async () => {
    const change = vi.fn();
    const submit = vi.fn();
    render(
      <MaskEditor
        src={IMG}
        alt="Portrait"
        width={400}
        height={300}
        onStrokesChange={change}
        onSubmit={submit}
      />,
    );
    expect(screen.getByText(/No mask yet/)).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Top half" }));
    expect(change).toHaveBeenLastCalledWith([maskRegion("top", 400, 300)]);
    expect(screen.getByText("1 stroke in the mask.")).toBeTruthy();
    // Apply waits for a prompt
    const apply = screen.getByRole("button", { name: "Apply" }) as HTMLButtonElement;
    expect(apply.disabled).toBe(true);
    fireEvent.change(screen.getByRole("textbox"), { target: { value: "a red scarf" } });
    expect(apply.disabled).toBe(false);
    fireEvent.click(apply);
    expect(submit.mock.calls[0]![0]).toMatchObject({
      mode: "inpaint",
      prompt: "a red scarf",
      strokes: [maskRegion("top", 400, 300)],
    });
    // ⌘Z on the editor undoes, the tools switch by letter
    const root = screen.getByRole("toolbar", { name: "Mask tools" });
    fireEvent.keyDown(root, { key: "z", metaKey: true });
    expect(change).toHaveBeenLastCalledWith([]);
    fireEvent.keyDown(root, { key: "e" });
    expect(screen.getByRole("button", { name: "Eraser (E)" }).getAttribute("aria-pressed")).toBe(
      "true",
    );
  });

  it("extends the frame with a preset and moves a side with the arrow keys", () => {
    const padding = vi.fn();
    render(
      <MaskEditor
        src={IMG}
        alt="Beach"
        width={400}
        height={300}
        defaultMode="outpaint"
        onPaddingChange={padding}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Square 1:1" }));
    expect(padding).toHaveBeenLastCalledWith({ top: 50, bottom: 50, left: 0, right: 0 });
    expect(screen.getByText("New size: 400 × 400 px.")).toBeTruthy();
    const right = screen.getByRole("button", { name: /^Extend right: 0 px/ });
    fireEvent.keyDown(right, { key: "ArrowRight" });
    expect(padding).toHaveBeenLastCalledWith({ top: 50, bottom: 50, left: 0, right: 8 });
  });
});

describe("frame presets", () => {
  const frames = [
    { top: 0, right: 0, bottom: 0, left: 200 },
    { top: 0, right: 0, bottom: 0, left: 400 },
    { top: 150, right: 0, bottom: 0, left: 0 },
  ];
  it("turns shares into pixels", () => {
    expect(framePadding({ top: 0.5, right: 0, bottom: 0, left: 0.25 }, 400, 300)).toEqual({
      top: 150,
      right: 0,
      bottom: 0,
      left: 100,
    });
  });
  it("finds the nearest frame, or no extension", () => {
    expect(nearestFrame({ top: 0, right: 0, bottom: 0, left: 260 }, frames, 400, 300)).toBe(
      frames[0],
    );
    expect(nearestFrame({ top: 0, right: 0, bottom: 0, left: 40 }, frames, 400, 300)).toEqual({
      top: 0,
      right: 0,
      bottom: 0,
      left: 0,
    });
  });
  it("steps to the next frame on one side", () => {
    const none = { top: 0, right: 0, bottom: 0, left: 0 };
    expect(stepFrame(none, frames, "left", 1, 400, 300)).toBe(frames[0]);
    expect(stepFrame(frames[0]!, frames, "left", 1, 400, 300)).toBe(frames[1]);
    expect(stepFrame(frames[1]!, frames, "left", 1, 400, 300)).toBeNull();
    expect(stepFrame(frames[0]!, frames, "left", -1, 400, 300)).toEqual(none);
    expect(stepFrame(none, frames, "top", 1, 400, 300)).toBe(frames[2]);
  });
});

describe("MaskEditor presets", () => {
  const PRESETS = [
    { id: "left", label: "Extend left", frame: { top: 0, right: 0, bottom: 0, left: 0.5 } },
    { id: "up", label: "Extend up", frame: { top: 1.5, right: 0, bottom: 0, left: 0 } },
  ];
  it("offers the app's presets instead of the built-in ones and reports their id", async () => {
    const padding = vi.fn();
    const submit = vi.fn();
    render(
      <MaskEditor
        src={IMG}
        alt="Beach"
        width={400}
        height={300}
        defaultMode="outpaint"
        defaultPrompt="More sky"
        outpaintPresets={PRESETS}
        onPaddingChange={padding}
        onSubmit={submit}
      />,
    );
    expect(screen.queryByRole("button", { name: "Square 1:1" })).toBeNull();
    // 1.5× the height is beyond the default maxPadding of 1: it grows to fit the preset
    fireEvent.click(screen.getByRole("button", { name: "Extend up" }));
    expect(padding).toHaveBeenLastCalledWith({ top: 450, right: 0, bottom: 0, left: 0 }, "up");
    expect(screen.getByRole("button", { name: "Extend up" }).getAttribute("aria-pressed")).toBe(
      "true",
    );
    expect(screen.getByText("New size: 400 × 750 px. Preset: Extend up.")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Apply" }));
    await act(async () => {});
    expect(submit.mock.calls[0]![0]).toMatchObject({ preset: "up", padding: { top: 450 } });
  });
  it("snaps: the arrow keys jump from preset to preset", () => {
    const padding = vi.fn();
    render(
      <MaskEditor
        src={IMG}
        alt="Beach"
        width={400}
        height={300}
        defaultMode="outpaint"
        outpaintPresets={PRESETS}
        snapToPresets
        onPaddingChange={padding}
      />,
    );
    const left = screen.getByRole("button", { name: /^Extend left: 0 px/ });
    fireEvent.keyDown(left, { key: "ArrowLeft" });
    expect(padding).toHaveBeenLastCalledWith({ top: 0, right: 0, bottom: 0, left: 200 }, "left");
    fireEvent.keyDown(left, { key: "ArrowRight" });
    expect(padding).toHaveBeenLastCalledWith({ top: 0, right: 0, bottom: 0, left: 0 }, undefined);
  });
  it("keeps the built-in behaviour without the new props", () => {
    const padding = vi.fn();
    render(
      <MaskEditor
        src={IMG}
        alt="Beach"
        width={400}
        height={300}
        defaultMode="outpaint"
        onPaddingChange={padding}
      />,
    );
    const chip = screen.getByRole("button", { name: "Zoom out 2×" });
    expect(chip.hasAttribute("aria-pressed")).toBe(false);
    fireEvent.click(chip);
    expect(padding.mock.calls[0]).toHaveLength(1);
  });
});

describe("OverlayEditor", () => {
  it("moves by keyboard and asks for review below the threshold", () => {
    const change = vi.fn();
    render(
      <OverlayEditor
        src={IMG}
        alt="Wrist"
        overlay={IMG}
        overlayAlt="Watch dial"
        confidence={0.62}
        onChange={change}
      />,
    );
    expect(screen.getByText("Confidence 62%")).toBeTruthy();
    expect(screen.getByText("Needs review")).toBeTruthy();
    const box = screen.getByRole("group", { name: /^Watch dial: centre at 50%/ });
    fireEvent.keyDown(box, { key: "ArrowRight", shiftKey: true });
    expect(change.mock.calls[0]![0].x).toBeCloseTo(0.55);
  });
  it("draws squash and tilt, and shows their sliders with perspective", () => {
    expect(overlayPerspective({})).toBe("");
    expect(overlayPerspective({ squash: 0.5 })).toBe("scaleY(0.5)");
    expect(overlayPerspective({ squash: 0.5, tilt: 30 })).toBe(
      "rotate(30deg) scaleY(0.5) rotate(-30deg)",
    );
    expect(
      clampOverlay({ x: 0.5, y: 0.5, scale: 0.2, rotation: 0, opacity: 1, squash: 0, tilt: 120 }),
    ).toMatchObject({ squash: 0.1, tilt: 90 });
    const change = vi.fn();
    const { container } = render(
      <OverlayEditor
        src={IMG}
        alt="Wrist"
        overlay={IMG}
        perspective
        defaultValue={{ squash: 0.6, tilt: 20 }}
        onChange={change}
      />,
    );
    const art = container.querySelector<HTMLElement>(".tf-overlayed-art")!;
    expect(art.style.transform).toBe("rotate(20deg) scaleY(0.6) rotate(-20deg)");
    expect(screen.getByRole("group", { name: /squashed to 60%, tilted 20°$/ })).toBeTruthy();
    const squash = screen.getByRole("slider", { name: "Squash" });
    fireEvent.change(squash, { target: { value: "50" } });
    expect(change.mock.calls.at(-1)![0]).toMatchObject({ squash: 0.5, tilt: 20 });
    expect(screen.getByRole("slider", { name: "Tilt" })).toBeTruthy();
  });
  it("hides the opacity slider and takes the preview opacity", () => {
    const { container } = render(
      <OverlayEditor
        src={IMG}
        alt="Wrist"
        overlay={IMG}
        showOpacity={false}
        previewOpacity={0.4}
      />,
    );
    expect(screen.queryByRole("slider", { name: "Opacity" })).toBeNull();
    expect(container.querySelector<HTMLElement>(".tf-overlayed-art")!.style.opacity).toBe("0.4");
  });
  it("speaks German for perspective and presets", () => {
    render(
      <UIProvider
        scope="subtree"
        locale="de-DE"
        messages={{
          overlaySquash: "Stauchen",
          overlayTilt: "Neigen",
          overlayPerspective: (s, d) => `gestaucht auf ${s}, geneigt um ${d}°`,
          maskPresetActive: (l) => `Vorlage: ${l}.`,
        }}
      >
        <OverlayEditor src={IMG} alt="Handgelenk" overlay={IMG} perspective />
      </UIProvider>,
    );
    expect(screen.getByRole("slider", { name: "Stauchen" })).toBeTruthy();
    expect(screen.getByRole("slider", { name: "Neigen" })).toBeTruthy();
    expect(screen.queryByText("Squash")).toBeNull();
    expect(
      screen.getByRole("group", { name: /gestaucht auf 100[\s\u202f]%, geneigt um 0°$/ }),
    ).toBeTruthy();
  });
  it("is fine without review above the threshold", () => {
    render(<OverlayEditor src={IMG} alt="Wrist" overlay={IMG} confidence={0.91} />);
    expect(screen.queryByText("Needs review")).toBeNull();
  });
});

const JOBS: CreatorJob[] = [
  {
    id: "a",
    title: "Character sheet",
    status: "running",
    progress: 0.4,
    step: "Side view",
    cost: 0.12,
  },
  { id: "b", title: "Reel", status: "queued" },
  { id: "c", title: "Inpaint", status: "failed", error: "The model timed out" },
];

describe("JobTray", () => {
  it("lists jobs with progress, cost, cancel and retry, and collapses", () => {
    const cancel = vi.fn();
    const retry = vi.fn();
    render(<JobTray jobs={JOBS} onCancel={cancel} onRetry={retry} />);
    expect(screen.getByText("1 running, 1 queued")).toBeTruthy();
    expect(screen.getByText("~€0.12")).toBeTruthy();
    expect(
      screen
        .getByRole("progressbar", { name: "Progress of Character sheet" })
        .getAttribute("aria-valuenow"),
    ).toBe("40");
    expect(screen.getByText("The model timed out")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Cancel Reel" }));
    fireEvent.click(screen.getByRole("button", { name: "Retry Inpaint" }));
    expect(cancel).toHaveBeenCalledWith("b");
    expect(retry).toHaveBeenCalledWith("c");
    const head = screen.getByRole("button", { name: /Jobs/ });
    fireEvent.click(head);
    expect(head.getAttribute("aria-expanded")).toBe("false");
    expect(screen.queryByText("Reel")).toBeNull();
  });

  it("announces jobs that finish or fail", () => {
    const { rerender, container } = render(<JobTray jobs={JOBS} />);
    act(() => {
      rerender(
        <JobTray
          jobs={[{ ...JOBS[0]!, status: "done" }, { ...JOBS[1]!, status: "failed" }, JOBS[2]!]}
        />,
      );
    });
    const live = container.querySelector("[aria-live='polite']")!;
    expect(live.textContent).toBe("Character sheet is done. Reel failed.");
  });

  it("is a pill with the count for the top bar", () => {
    render(<JobTray variant="pill" jobs={JOBS} />);
    const pill = screen.getByRole("button", { name: "Jobs 2: 1 running, 1 queued" });
    expect(pill.textContent).toContain("2");
    fireEvent.click(pill);
    expect(screen.getByRole("dialog", { name: "Jobs" })).toBeTruthy();
  });

  it("speaks German through messages", () => {
    render(
      <UIProvider
        scope="subtree"
        locale="de-DE"
        messages={{
          jobsTitle: "Aufträge",
          jobsRunning: (_n, f) => `${f} läuft`,
          jobsQueued: (_n, f) => `${f} wartet`,
          jobStatus: { running: "Läuft", queued: "Wartet", failed: "Fehlgeschlagen" },
          jobProgress: (t) => `Fortschritt von ${t}`,
          jobCancel: (t) => `${t} abbrechen`,
          jobRetry: (t) => `${t} wiederholen`,
          jobCostHint: "Geschätzte Kosten",
          maskTools: "Masken-Werkzeuge",
          maskBrush: "Pinsel",
          maskEraser: "Radierer",
          maskRect: "Rechteck",
          maskEmpty: "Noch keine Maske.",
          maskQuickAreas: "Schnellauswahl",
          maskRegions: { all: "Ganzes Bild", top: "Obere Hälfte" },
          maskMode: "Bearbeitungsmodus",
          maskInpaint: "Übermalen",
          maskOutpaint: "Rahmen erweitern",
          maskPrompt: "Was soll sich ändern?",
          maskApply: "Anwenden",
        }}
      >
        <JobTray jobs={JOBS} onCancel={() => {}} onRetry={() => {}} />
        <MaskEditor src={IMG} alt="Bild" width={400} height={300} onSubmit={() => {}} />
      </UIProvider>,
    );
    expect(screen.getByText("1 läuft, 1 wartet")).toBeTruthy();
    expect(screen.getByText("~0,12 €")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Reel abbrechen" })).toBeTruthy();
    expect(screen.getByRole("toolbar", { name: "Masken-Werkzeuge" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Obere Hälfte" })).toBeTruthy();
    expect(screen.getByText("Noch keine Maske.")).toBeTruthy();
    expect(screen.queryByText(/running|No mask yet|Top half/)).toBeNull();
  });
});
