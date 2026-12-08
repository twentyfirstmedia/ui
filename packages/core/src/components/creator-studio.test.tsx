// @vitest-environment jsdom
import * as React from "react";
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { UIProvider } from "../provider.js";
import {
  CharacterSheet,
  ModelCompare,
  PromptField,
  ReferenceBoard,
  type CharacterVersion,
  type ReferenceItem,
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
  globalThis.requestAnimationFrame ??= ((cb: FrameRequestCallback) =>
    setTimeout(() => cb(0), 0)) as unknown as typeof requestAnimationFrame;
});
afterEach(cleanup);

const panels = (p: string, src = true) =>
  ["Front", "Side"].map((label) => ({
    id: p + label,
    label,
    src: src ? `data:${p}${label}` : undefined,
  }));
const VERSIONS: CharacterVersion[] = [
  { id: "v1", panels: panels("a") },
  { id: "v2", panels: panels("b") },
  { id: "v3", panels: panels("c", false), state: "generating" },
];

describe("CharacterSheet", () => {
  it("shows the newest version, steps back and makes one current", () => {
    const current = vi.fn();
    render(<CharacterSheet name="Maya" versions={VERSIONS} current={0} onMakeCurrent={current} />);
    expect(screen.getAllByText("Generating").length).toBeGreaterThan(0);
    expect(screen.queryByRole("button", { name: /Make current/ })).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Previous version" }));
    expect(screen.getByRole("img", { name: "Maya, Front" }).getAttribute("src")).toBe(
      "data:bFront",
    );
    fireEvent.click(screen.getByRole("button", { name: "Make current" }));
    expect(current).toHaveBeenCalledWith(1);
  });

  it("regenerates with the chosen mode", () => {
    const regen = vi.fn();
    render(<CharacterSheet name="Maya" versions={VERSIONS.slice(0, 2)} onRegenerate={regen} />);
    fireEvent.click(screen.getByRole("button", { name: "Regenerate" }));
    const dialog = screen.getByRole("dialog", { name: "Regenerate" });
    fireEvent.click(within(dialog).getByLabelText("Evolve"));
    expect(within(dialog).getByText(/The same face/)).toBeTruthy();
    fireEvent.click(within(dialog).getByRole("button", { name: "Generate" }));
    expect(regen).toHaveBeenCalledWith("evolve");
  });

  it("compares two versions side by side", () => {
    const onCompare = vi.fn();
    render(
      <CharacterSheet name="Maya" versions={VERSIONS.slice(0, 2)} onCompareChange={onCompare} />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Compare" }));
    expect(onCompare).toHaveBeenCalledWith([0, 1]);
    expect(screen.getAllByRole("img")).toHaveLength(4);
    fireEvent.change(screen.getByLabelText("Left version"), { target: { value: "1" } });
    expect(onCompare).toHaveBeenLastCalledWith([1, 1]);
    fireEvent.click(screen.getByRole("button", { name: "Close comparison" }));
    expect(onCompare).toHaveBeenLastCalledWith(null);
  });
});

const REFS: ReferenceItem[] = [
  { id: "a", role: "face", src: "data:a" },
  { id: "b", role: "outfit", src: "data:b", strength: "exact" },
  { id: "c", role: "face", src: "data:c", label: "Side face" },
];

describe("ReferenceBoard", () => {
  it("changes role, strength and on/off, and removes", () => {
    const change = vi.fn();
    render(<ReferenceBoard defaultItems={REFS} onChange={change} />);
    const tiles = screen.getAllByRole("article");
    fireEvent.change(within(tiles[0]!).getByLabelText("Role"), { target: { value: "hair" } });
    expect(change.mock.calls.at(-1)![0][0]).toMatchObject({ id: "a", role: "hair" });
    fireEvent.change(within(tiles[1]!).getByLabelText("Strength"), { target: { value: "loose" } });
    expect(change.mock.calls.at(-1)![0][1]).toMatchObject({ strength: "loose" });
    fireEvent.click(within(tiles[2]!).getByRole("switch", { name: "Use Side face" }));
    expect(change.mock.calls.at(-1)![0][2]).toMatchObject({ enabled: false });
    fireEvent.click(screen.getByRole("button", { name: "Remove Side face" }));
    expect(change.mock.calls.at(-1)![0].map((x: ReferenceItem) => x.id)).toEqual(["a", "b"]);
  });

  it("moves a tile by keyboard and announces it", () => {
    const change = vi.fn();
    render(<ReferenceBoard defaultItems={REFS} onChange={change} />);
    const grip = screen.getByRole("button", { name: "Move Face" });
    fireEvent.keyDown(grip, { key: " " });
    expect(screen.getByText(/Face picked up, position 1 of 3/)).toBeTruthy();
    fireEvent.keyDown(screen.getByRole("button", { name: "Move Face" }), { key: "ArrowRight" });
    fireEvent.keyDown(screen.getByRole("button", { name: "Move Face" }), { key: " " });
    expect(change).toHaveBeenLastCalledWith([REFS[1], REFS[0], REFS[2]]);
    expect(screen.getByText(/dropped at position 2 of 3/)).toBeTruthy();
  });

  it("moves within its role when grouped, Escape puts it back", () => {
    const change = vi.fn();
    render(
      <ReferenceBoard defaultItems={REFS} onChange={change} groupByRole onUpload={() => {}} />,
    );
    expect(screen.getByRole("group", { name: /Face/ })).toBeTruthy();
    const grip = screen.getByRole("button", { name: "Move Face" });
    fireEvent.keyDown(grip, { key: " " });
    expect(screen.getByText(/position 1 of 2/)).toBeTruthy();
    fireEvent.keyDown(screen.getByRole("button", { name: "Move Face" }), { key: "Escape" });
    expect(change).not.toHaveBeenCalled();
  });

  it("hands picked files to onUpload with the group's role", () => {
    const upload = vi.fn();
    const { container } = render(
      <ReferenceBoard
        defaultItems={REFS}
        groupByRole
        roles={["face", "outfit"]}
        onUpload={upload}
      />,
    );
    const inputs = container.querySelectorAll<HTMLInputElement>('input[type="file"]');
    const file = new File(["x"], "me.png", { type: "image/png" });
    fireEvent.change(inputs[1]!, { target: { files: [file] } });
    expect(upload).toHaveBeenCalledWith([file], "outfit");
  });
});

describe("ModelCompare", () => {
  it("shows the stats and picks a winner", () => {
    const pick = vi.fn();
    render(
      <ModelCompare
        prompt="A portrait"
        onWinnerChange={pick}
        results={[
          {
            id: "a",
            model: "Alpha",
            src: "data:a",
            durationMs: 8400,
            cost: 0.04,
            size: "1024 × 1024",
          },
          { id: "b", model: "Beta", state: "generating" },
        ]}
      />,
    );
    expect(screen.getByText("8.4 s")).toBeTruthy();
    expect(screen.getByText("€0.04")).toBeTruthy();
    const pickBeta = screen.getByRole("button", { name: "Pick winner: Beta" });
    expect((pickBeta as HTMLButtonElement).disabled).toBe(true);
    fireEvent.click(screen.getByRole("button", { name: "Pick winner: Alpha" }));
    expect(pick).toHaveBeenCalledWith("a");
    expect(screen.getByRole("button", { name: "Winner: Alpha" }).getAttribute("aria-pressed")).toBe(
      "true",
    );
  });
});

describe("ModelCompare onOpen", () => {
  it("makes the picture a button that opens the result, the slider handle stays", () => {
    const open = vi.fn();
    render(
      <ModelCompare
        onOpen={open}
        results={[
          { id: "a", model: "Alpha", src: "data:a" },
          { id: "b", model: "Beta", src: "data:b", before: "data:b0" },
          { id: "c", model: "Gamma", state: "generating" },
        ]}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "View larger: Alpha" }));
    expect(open).toHaveBeenCalledWith("a");
    fireEvent.click(screen.getByRole("button", { name: "View larger: Beta" }));
    expect(open).toHaveBeenLastCalledWith("b");
    // the before/after handle is still there, not inside the button
    const knob = screen.getByRole("slider");
    expect(knob.closest("button")).toBeNull();
    expect(screen.queryByRole("button", { name: "View larger: Gamma" })).toBeNull();
  });

  it("takes the German name from messages", () => {
    render(
      <UIProvider scope="subtree" messages={{ enlargeResult: (m) => `Größer ansehen: ${m}` }}>
        <ModelCompare onOpen={() => {}} results={[{ id: "a", model: "Alpha", src: "data:a" }]} />
      </UIProvider>,
    );
    expect(screen.getByRole("button", { name: "Größer ansehen: Alpha" })).toBeTruthy();
    expect(screen.queryByRole("button", { name: /View larger/ })).toBeNull();
  });

  it("has no open button without onOpen", () => {
    const { container } = render(
      <ModelCompare results={[{ id: "a", model: "Alpha", src: "data:a" }]} />,
    );
    expect(container.querySelector(".tf-mcmp-open")).toBeNull();
  });
});

describe("ReferenceBoard groupLayout", () => {
  it("wraps the role sections for columns, and only then", () => {
    const { container, rerender } = render(<ReferenceBoard items={REFS} groupByRole />);
    expect(container.querySelector(".tf-refboard-groups")).toBeNull();
    expect(container.querySelector(".tf-refboard.cols")).toBeNull();
    rerender(<ReferenceBoard items={REFS} groupByRole groupLayout="columns" />);
    const wrap = container.querySelector<HTMLElement>(".tf-refboard.cols > .tf-refboard-groups")!;
    expect(wrap).toBeTruthy();
    const groups = wrap.querySelectorAll(":scope > .tf-refboard-group");
    expect(groups.length).toBeGreaterThan(1);
    expect(wrap.style.getPropertyValue("--groups")).toBe(String(Math.min(4, groups.length)));
    // without groupByRole the layout prop changes nothing
    rerender(<ReferenceBoard items={REFS} groupLayout="columns" />);
    expect(container.querySelector(".tf-refboard-groups")).toBeNull();
  });
});

describe("PromptField", () => {
  it("replaces the whole text with libraryMode=replace and says so", () => {
    const change = vi.fn();
    render(
      <PromptField
        defaultValue="old text"
        onChange={change}
        libraryMode="replace"
        library={[{ id: "l", title: "Light", text: "soft light" }]}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Insert from library" }));
    fireEvent.click(screen.getByRole("button", { name: /Light/ }));
    expect(change).toHaveBeenLastCalledWith("soft light");
    expect(
      screen.getByText("Prompt replaced with “Light”. Undo brings the old text back."),
    ).toBeTruthy();
  });

  it("replaces through onLibrary's callback too", () => {
    const change = vi.fn();
    render(
      <PromptField
        defaultValue="old"
        onChange={change}
        libraryMode="replace"
        onLibrary={(put) => put("new prompt")}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Insert from library" }));
    expect(change).toHaveBeenLastCalledWith("new prompt");
  });

  it("inserts variables and library entries at the cursor, counts and warns", async () => {
    const change = vi.fn();
    render(
      <PromptField
        defaultValue="Hello "
        onChange={change}
        max={10}
        variables={[{ name: "name" }]}
        library={[{ id: "l", title: "Light", text: "soft light" }]}
      />,
    );
    const box = screen.getByLabelText("Prompt") as HTMLTextAreaElement;
    box.setSelectionRange(6, 6);
    fireEvent.click(screen.getByRole("button", { name: /\{name\}/ }));
    expect(change).toHaveBeenLastCalledWith("Hello {name}");
    expect(screen.getByText("12 / 10")).toBeTruthy();
    expect(screen.getByText("2 characters too long")).toBeTruthy();
    expect(box.getAttribute("aria-invalid")).toBe("true");
    fireEvent.click(screen.getByRole("button", { name: "Insert from library" }));
    fireEvent.click(screen.getByRole("button", { name: /Light/ }));
    expect(change.mock.calls.at(-1)![0]).toContain("soft light");
    await act(async () => {});
  });

  it("keeps the avoid list apart", () => {
    const avoid = vi.fn();
    render(<PromptField defaultAvoid={["text"]} onAvoidChange={avoid} />);
    const input = screen.getByLabelText("Avoid");
    fireEvent.change(input, { target: { value: "logos" } });
    fireEvent.keyDown(input, { key: "Enter" });
    expect(avoid).toHaveBeenCalledWith(["text", "logos"]);
    expect(screen.getByText("Used word for word")).toBeTruthy();
  });
});

describe("in German", () => {
  it("shows no English default", () => {
    const { container } = render(
      <UIProvider
        scope="subtree"
        locale="de-DE"
        messages={{
          creatorState: { ready: "Fertig", generating: "Wird erzeugt" },
          makeCurrent: "Aktuell machen",
          regenerate: "Neu erzeugen",
          compareVersions: "Vergleichen",
          currentVersion: "Aktuell",
          referenceRoles: { face: "Gesicht", outfit: "Outfit" },
          referenceStrengths: { normal: "Normal", exact: "Genau", loose: "Locker" },
          referenceRole: "Rolle",
          referenceStrength: "Stärke",
          referenceUse: "Nutzen",
          useReference: (n) => `${n} nutzen`,
          moveReference: (n) => `${n} verschieben`,
          removeReference: (n) => `${n} entfernen`,
          referenceHowToMove: "Leertaste zum Aufnehmen",
          references: "Referenzen",
          addReference: "Referenzen hinzufügen",
          dropReferences: "Bilder ablegen",
          pickWinner: "Als Sieger wählen",
          durationLabel: "Dauer",
          costLabel: "Kosten",
          sizeLabel: "Größe",
          durationSeconds: (n) => `${n} s`,
          prompt: "Prompt",
          usedVerbatim: "Wird wörtlich verwendet",
          avoid: "Vermeiden",
          avoidHint: "Was nicht zu sehen sein soll.",
          avoidPlaceholder: "Eingeben und Enter",
          variables: "Variablen",
          insertVariable: (n) => `${n} einfügen`,
          charsOfMax: (n, m) => `${n} von ${m} Zeichen`,
          versionLabel: (n, c) => `Version ${n} von ${c}`,
          previousVersion: "Vorherige Version",
          nextVersion: "Nächste Version",
          remove: "Entfernen",
        }}
      >
        <CharacterSheet
          name="Maya"
          versions={VERSIONS.slice(0, 2)}
          current={0}
          onMakeCurrent={() => {}}
          onRegenerate={() => {}}
        />
        <ReferenceBoard defaultItems={REFS.slice(0, 2)} onUpload={() => {}} />
        <ModelCompare
          onWinnerChange={() => {}}
          results={[
            { id: "a", model: "Alpha", src: "data:a", durationMs: 8400, cost: 0.04, size: "1 × 1" },
          ]}
        />
        <PromptField defaultValue="" max={100} defaultAvoid={[]} variables={[{ name: "x" }]} />
      </UIProvider>,
    );
    const text = container.textContent ?? "";
    expect(text).toContain("8,4 s");
    expect(text).toContain("0,04");
    for (const en of [
      "Ready",
      "Make current",
      "Regenerate",
      "Compare",
      "Role",
      "Strength",
      "Pick winner",
      "Time",
      "Cost",
      "Used word for word",
      "Avoid",
      "Variables",
      "Add references",
    ])
      expect(text, en).not.toContain(en);
    const labels = [...container.querySelectorAll("[aria-label]")].map((e) =>
      e.getAttribute("aria-label"),
    );
    expect(labels.join("|")).not.toMatch(/Move |Remove |characters|References|Previous version/);
  });
});
