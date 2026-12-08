"use client";
/**
 * Creator studio, for apps that make AI people and their content: CharacterSheet (the views of a
 * person per version, with make current, regenerate keep | evolve | fresh and a side-by-side
 * comparison), ReferenceBoard and ReferenceTile (reference images with a role, a strength and an
 * on/off switch, sorted by drag or keyboard), ModelCompare (2–8 results of the same prompt, pick a
 * winner) and PromptField (a prompt used word for word, with what to avoid, variables and a
 * library).
 */
import * as React from "react";
import { cx } from "../cx.js";
import { useFormat, useStrings } from "../context.js";
import { CREATOR_STUDIO_STRINGS } from "../strings.js";
import { Icon } from "../Icon.js";
import { registerIcons } from "../icons.js";
import { characterSheet, columns2, gripVertical, reference } from "../icon-library.js";
import { useControlled, useId } from "../hooks.js";
import { Badge, Button, IconButton } from "./foundation.js";
import { Spinner } from "./building-blocks.js";
import { FormField, Segmented, TagInput } from "./forms.js";
import { Switch } from "./inputs.js";
import { Popover } from "./overlays.js";
import { BeforeAfter } from "./media.js";
import { VersionSwitch } from "./chat-thread.js";
import type {
  CharacterPanel,
  CharacterSheetProps,
  CreatorJobState,
  ModelCompareProps,
  PromptFieldProps,
  ReferenceBoardProps,
  ReferenceItem,
  ReferenceRole,
  ReferenceStrength,
  ReferenceTileProps,
  RegenerateMode,
} from "./types.js";

registerIcons({ characterSheet, columns2, gripVertical, reference });

const STATE_TONE: Record<CreatorJobState, "neutral" | "info" | "success" | "danger"> = {
  queued: "neutral",
  generating: "info",
  ready: "success",
  failed: "danger",
};

/** What is shown where there is no picture yet: queued, generating (a spinner) or failed. */
function Pending(p: { state: CreatorJobState; error?: string }) {
  const t = useStrings(CREATOR_STUDIO_STRINGS);
  const word = t.creatorState[p.state] ?? p.state;
  return (
    <div className={cx("tf-cs-pending", p.state)}>
      {p.state === "generating" ? (
        <Spinner label={word} />
      ) : (
        <Icon name={p.state === "failed" ? "x" : "clock"} size={20} />
      )}
      <span>{p.state === "failed" && p.error ? p.error : word}</span>
    </div>
  );
}

/* ── CharacterSheet ── */
const MODES: RegenerateMode[] = ["keep", "evolve", "fresh"];

function sheetState(panels: CharacterPanel[], own: CreatorJobState | undefined): CreatorJobState {
  if (own) return own;
  if (panels.some((x) => x.state === "failed")) return "failed";
  if (panels.some((x) => x.state === "generating")) return "generating";
  if (panels.length && panels.every((x) => x.src || x.state === "ready")) return "ready";
  return "queued";
}

function Panels(p: {
  panels: CharacterPanel[];
  state: CreatorJobState;
  ratio?: number;
  name: string;
  onOpen?: (panel: CharacterPanel) => void;
  label: string;
}) {
  return (
    <ul className="tf-cs-panels" aria-label={p.label}>
      {p.panels.map((panel) => {
        const st: CreatorJobState =
          panel.state ?? (panel.src ? "ready" : p.state === "ready" ? "queued" : p.state);
        const media =
          st === "ready" && panel.src ? (
            <img
              src={panel.src}
              alt={panel.alt ?? `${p.name}, ${panel.label}`}
              loading="lazy"
              draggable={false}
            />
          ) : (
            <Pending state={st} error={panel.error} />
          );
        return (
          <li
            key={panel.id}
            className={cx("tf-cs-panel", st)}
            aria-busy={st === "generating" || undefined}
          >
            <figure>
              <div
                className="tf-cs-media"
                style={
                  p.ratio ? ({ aspectRatio: String(p.ratio) } as React.CSSProperties) : undefined
                }
              >
                {p.onOpen && st === "ready" && panel.src ? (
                  <button type="button" className="tf-cs-open" onClick={() => p.onOpen?.(panel)}>
                    {media}
                  </button>
                ) : (
                  media
                )}
              </div>
              <figcaption>{panel.label}</figcaption>
            </figure>
          </li>
        );
      })}
    </ul>
  );
}

export function CharacterSheet(p: CharacterSheetProps) {
  const t = useStrings(CREATOR_STUDIO_STRINGS);
  const { formatNumber } = useFormat();
  const uid = useId("csheet");
  const versions = p.versions;
  const count = Math.max(1, versions.length);
  const [vi, setVi] = useControlled(p.version, p.defaultVersion ?? count - 1, p.onVersionChange);
  const i = Math.min(Math.max(0, vi), count - 1);
  const v = versions[i];
  const panels = v?.panels ?? [];
  const state = sheetState(panels, v?.state);
  const busy = state === "queued" || state === "generating";
  const [compare, setCompare] = useControlled<[number, number] | null>(
    p.compare,
    p.defaultCompare ?? null,
    p.onCompareChange,
  );
  const modes = p.regenerateModes ?? MODES;
  const [mode, setMode] = React.useState<RegenerateMode>(p.defaultMode ?? modes[0] ?? "keep");
  const isCurrent = p.current === i;
  const modeWord = { keep: t.modeKeep, evolve: t.modeEvolve, fresh: t.modeFresh };
  const modeHint = { keep: t.modeKeepHint, evolve: t.modeEvolveHint, fresh: t.modeFreshHint };
  const versionName = (n: number) => versions[n]?.label ?? t.versionN(formatNumber(n + 1));

  const head = (
    <div className="tf-cs-head">
      <div className="tf-cs-title">
        <Icon name="characterSheet" size={16} />
        <b id={uid + "-t"}>{p.name}</b>
        <Badge tone={STATE_TONE[state]} dot>
          {t.creatorState[state] ?? state}
        </Badge>
        {isCurrent && <Badge tone="info">{t.currentVersion}</Badge>}
      </div>
      {versions.length > 1 && !compare && (
        <VersionSwitch
          count={versions.length}
          index={i}
          onChange={setVi}
          busy={p.versionBusy}
          className="tf-cs-versions"
        />
      )}
    </div>
  );

  if (compare && versions.length > 1) {
    const pair: [number, number] = [
      Math.min(Math.max(0, compare[0]), count - 1),
      Math.min(Math.max(0, compare[1]), count - 1),
    ];
    return (
      <section
        className={cx("tf-cs", "comparing", p.surface && "tf-" + p.surface, p.className)}
        style={p.style}
        aria-labelledby={uid + "-t"}
      >
        {head}
        <div className="tf-cs-compare">
          {pair.map((n, side) => {
            const cv = versions[n];
            const cp = cv?.panels ?? [];
            return (
              <div key={side} className="tf-cs-side">
                <label className="tf-cs-pick">
                  <span className="tf-sr-only">{side === 0 ? t.compareLeft : t.compareRight}</span>
                  <select
                    className="tf-input"
                    value={n}
                    onChange={(e) => {
                      const next: [number, number] = [...pair];
                      next[side] = Number(e.target.value);
                      setCompare(next);
                    }}
                  >
                    {versions.map((_, k) => (
                      <option key={k} value={k}>
                        {versionName(k)}
                        {p.current === k ? ` · ${t.currentVersion}` : ""}
                      </option>
                    ))}
                  </select>
                </label>
                <Panels
                  panels={cp}
                  state={sheetState(cp, cv?.state)}
                  ratio={p.ratio}
                  name={p.name}
                  label={versionName(n)}
                  onOpen={p.onPanelOpen ? (x) => p.onPanelOpen?.(x, n) : undefined}
                />
              </div>
            );
          })}
        </div>
        <div className="tf-cs-actions">
          <Button size="sm" variant="ghost" icon="x" onClick={() => setCompare(null)}>
            {t.closeCompare}
          </Button>
        </div>
      </section>
    );
  }

  return (
    <section
      className={cx("tf-cs", state, p.surface && "tf-" + p.surface, p.className)}
      style={p.style}
      aria-labelledby={uid + "-t"}
      aria-busy={busy || undefined}
    >
      {head}
      {v?.error && state === "failed" && <p className="tf-cs-error">{v.error}</p>}
      <Panels
        panels={panels}
        state={state}
        ratio={p.ratio}
        name={p.name}
        label={t.views}
        onOpen={p.onPanelOpen ? (x) => p.onPanelOpen?.(x, i) : undefined}
      />
      {v?.meta && <div className="tf-cs-meta">{v.meta}</div>}
      {(p.onMakeCurrent || p.onRegenerate || versions.length > 1 || p.actions) && (
        <div className="tf-cs-actions">
          {p.onMakeCurrent && !isCurrent && state === "ready" && (
            <Button size="sm" variant="secondary" icon="check" onClick={() => p.onMakeCurrent?.(i)}>
              {t.makeCurrent}
            </Button>
          )}
          {p.onRegenerate && (
            <Popover
              align="start"
              side="top"
              width={300}
              role="dialog"
              label={t.regenerate}
              trigger={({ open, toggle }) => (
                <Button
                  size="sm"
                  variant="soft"
                  icon="refresh"
                  disabled={busy}
                  aria-expanded={open}
                  aria-haspopup="dialog"
                  onClick={toggle}
                >
                  {t.regenerate}
                </Button>
              )}
            >
              {({ close }) => (
                <div className="tf-cs-regen">
                  <Segmented
                    size="sm"
                    block
                    label={t.regenerateMode}
                    options={modes.map((m) => ({ value: m, label: modeWord[m] }))}
                    value={mode}
                    onChange={(m) => setMode(m as RegenerateMode)}
                  />
                  <p className="tf-cs-regen-hint">{modeHint[mode]}</p>
                  <Button
                    size="sm"
                    icon="sparkle"
                    onClick={() => {
                      p.onRegenerate?.(mode);
                      close();
                    }}
                  >
                    {t.generate}
                  </Button>
                </div>
              )}
            </Popover>
          )}
          {versions.length > 1 && (
            <Button
              size="sm"
              variant="ghost"
              icon="columns2"
              onClick={() => setCompare([Math.max(0, i - 1) === i ? 1 : i - 1, i])}
            >
              {t.compareVersions}
            </Button>
          )}
          {p.actions}
        </div>
      )}
    </section>
  );
}

/* ── ReferenceTile and ReferenceBoard ── */
export const REFERENCE_ROLES: ReferenceRole[] = [
  "face",
  "body",
  "hair",
  "outfit",
  "pose",
  "location",
  "lighting",
  "style",
];
const STRENGTHS: ReferenceStrength[] = ["loose", "normal", "exact"];

function useRoleLabel(roleLabels?: Record<string, string>) {
  const t = useStrings(CREATOR_STUDIO_STRINGS);
  return (role: string) => roleLabels?.[role] ?? t.referenceRoles[role] ?? role;
}

interface TileHandle {
  grabbed: boolean;
  onPointerDown: (e: React.PointerEvent<HTMLButtonElement>) => void;
  onKeyDown: (e: React.KeyboardEvent<HTMLButtonElement>) => void;
  describedBy: string;
}

function Tile(p: ReferenceTileProps & { handle?: TileHandle }) {
  const t = useStrings(CREATOR_STUDIO_STRINGS);
  const uid = useId("ref");
  const roleLabel = useRoleLabel(p.roleLabels);
  const item = p.item;
  const on = item.enabled !== false;
  const roles = p.roles ?? REFERENCE_ROLES;
  const roleList = roles.includes(item.role) ? roles : [...roles, item.role];
  const name = item.label ?? roleLabel(item.role);
  const change = (patch: Partial<ReferenceItem>) => p.onChange?.({ ...item, ...patch });
  const uploading = item.state === "uploading";
  return (
    <article
      className={cx(
        "tf-ref",
        !on && "off",
        p.handle?.grabbed && "grabbed",
        item.state === "failed" && "failed",
        p.className,
      )}
      style={p.style}
      aria-labelledby={uid + "-n"}
    >
      <div className="tf-ref-media">
        {item.src && !uploading ? (
          <img src={item.src} alt={item.alt ?? name} loading="lazy" draggable={false} />
        ) : (
          <div className="tf-cs-pending">
            {uploading ? <Spinner label={t.referenceUploading} /> : <Icon name="image" size={20} />}
            <span>
              {uploading
                ? item.progress != null
                  ? t.referenceProgress(Math.round(item.progress))
                  : t.referenceUploading
                : (item.error ?? "")}
            </span>
          </div>
        )}
        <span className="tf-ref-role" id={uid + "-n"}>
          {name}
        </span>
        {!on && <span className="tf-ref-offmark">{t.referenceOff}</span>}
        {p.handle && (
          <button
            type="button"
            className="tf-ref-handle"
            aria-label={t.moveReference(name)}
            aria-pressed={p.handle.grabbed}
            aria-describedby={p.handle.describedBy}
            onPointerDown={p.handle.onPointerDown}
            onKeyDown={p.handle.onKeyDown}
          >
            <Icon name="gripVertical" size={14} />
          </button>
        )}
      </div>
      <div className="tf-ref-body">
        <label className="tf-ref-field">
          <span>{t.referenceRole}</span>
          <select
            className="tf-input"
            value={item.role}
            disabled={p.readOnly}
            onChange={(e) => change({ role: e.target.value })}
          >
            {roleList.map((r) => (
              <option key={r} value={r}>
                {roleLabel(r)}
              </option>
            ))}
          </select>
        </label>
        <label className="tf-ref-field">
          <span>{t.referenceStrength}</span>
          <select
            className="tf-input"
            value={item.strength ?? "normal"}
            disabled={p.readOnly}
            onChange={(e) => change({ strength: e.target.value as ReferenceStrength })}
          >
            {STRENGTHS.map((s) => (
              <option key={s} value={s}>
                {t.referenceStrengths[s] ?? s}
              </option>
            ))}
          </select>
        </label>
        <div className="tf-ref-row">
          <Switch
            checked={on}
            disabled={p.readOnly}
            label={t.useReference(name)}
            onChange={(e) => change({ enabled: e.target.checked })}
          >
            <span aria-hidden>{t.referenceUse}</span>
          </Switch>
          {p.onRemove && !p.readOnly && (
            <IconButton
              icon="trash"
              size="sm"
              variant="ghost"
              label={t.removeReference(name)}
              onClick={p.onRemove}
            />
          )}
        </div>
      </div>
    </article>
  );
}

/** One reference image with its role, strength and on/off switch. */
export function ReferenceTile(p: ReferenceTileProps) {
  return <Tile {...p} />;
}

function UploadTile(p: {
  role?: string;
  accept?: string;
  onUpload: (files: File[], role?: string) => void;
  label: string;
}) {
  const t = useStrings(CREATOR_STUDIO_STRINGS);
  const [over, setOver] = React.useState(false);
  return (
    <label
      className={cx("tf-ref-upload", over && "over")}
      onDragOver={(e) => {
        e.preventDefault();
        setOver(true);
      }}
      onDragLeave={() => setOver(false)}
      onDrop={(e) => {
        e.preventDefault();
        setOver(false);
        const files = Array.from(e.dataTransfer.files).filter(
          (f) => !p.accept || p.accept === "*" || f.type.startsWith(p.accept.replace("*", "")),
        );
        if (files.length) p.onUpload(files, p.role);
      }}
    >
      <input
        type="file"
        multiple
        accept={p.accept}
        className="tf-sr-only"
        onChange={(e) => {
          const files = Array.from(e.target.files ?? []);
          e.target.value = "";
          if (files.length) p.onUpload(files, p.role);
        }}
      />
      <Icon name="upload" size={18} />
      <b>{p.label}</b>
      <span>{t.dropReferences}</span>
    </label>
  );
}

export function ReferenceBoard(p: ReferenceBoardProps) {
  const t = useStrings(CREATOR_STUDIO_STRINGS);
  const { formatNumber } = useFormat();
  const uid = useId("refs");
  const roleLabel = useRoleLabel(p.roleLabels);
  const [items, setItems] = useControlled(p.items, p.defaultItems ?? [], p.onChange);
  const sortable = p.sortable !== false && !p.readOnly;
  // while dragging: the order shown, committed on drop
  const [drag, setDrag] = React.useState<{ id: string; order: string[]; keyboard: boolean } | null>(
    null,
  );
  const [said, setSaid] = React.useState("");
  const byId = React.useMemo(() => new Map(items.map((x) => [x.id, x])), [items]);
  const shown = drag
    ? drag.order.map((id) => byId.get(id)).filter((x): x is ReferenceItem => !!x)
    : items;
  const roles = p.roles ?? REFERENCE_ROLES;
  const groupKeys = p.groupByRole
    ? [
        ...roles.filter((r) => shown.some((x) => x.role === r) || p.onUpload),
        ...new Set(shown.map((x) => x.role).filter((r) => !roles.includes(r))),
      ]
    : [null];

  const peers = (order: string[], id: string) => {
    const role = byId.get(id)?.role;
    return p.groupByRole ? order.filter((x) => byId.get(x)?.role === role) : order;
  };
  const position = (order: string[], id: string) => {
    const list = peers(order, id);
    return [formatNumber(list.indexOf(id) + 1), formatNumber(list.length)] as const;
  };
  const nameOf = (id: string) => {
    const x = byId.get(id);
    return x ? (x.label ?? roleLabel(x.role)) : "";
  };
  const commit = (order: string[]) => {
    const next = order.map((id) => byId.get(id)).filter((x): x is ReferenceItem => !!x);
    if (next.map((x) => x.id).join() !== items.map((x) => x.id).join()) setItems(next);
  };
  /** Moves `id` before or after its neighbour of the same group. */
  const step = (order: string[], id: string, dir: -1 | 1) => {
    const list = peers(order, id);
    const k = list.indexOf(id);
    const other = list[k + dir];
    if (!other) return order;
    const next = order.filter((x) => x !== id);
    const at = next.indexOf(other) + (dir > 0 ? 1 : 0);
    next.splice(at, 0, id);
    return next;
  };

  const handleFor = (item: ReferenceItem): TileHandle => ({
    grabbed: drag?.id === item.id,
    describedBy: uid + "-how",
    onKeyDown: (e) => {
      const name = nameOf(item.id);
      if (e.key === " " || e.key === "Enter") {
        e.preventDefault();
        if (drag?.id === item.id) {
          commit(drag.order);
          const [pos, total] = position(drag.order, item.id);
          setSaid(t.referenceDropped(name, pos, total));
          setDrag(null);
        } else {
          const order = items.map((x) => x.id);
          setDrag({ id: item.id, order, keyboard: true });
          const [pos, total] = position(order, item.id);
          setSaid(t.referenceGrabbed(name, pos, total));
        }
      } else if (drag?.id === item.id && e.key === "Escape") {
        e.preventDefault();
        setDrag(null);
        setSaid(t.referenceCancelled(name));
      } else if (
        drag?.id === item.id &&
        ["ArrowLeft", "ArrowUp", "ArrowRight", "ArrowDown"].includes(e.key)
      ) {
        e.preventDefault();
        const order = step(
          drag.order,
          item.id,
          e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 1,
        );
        setDrag({ ...drag, order });
        const [pos, total] = position(order, item.id);
        setSaid(t.referenceMoved(name, pos, total));
        // the handle stays focused while its tile moves in the DOM
        const btn = e.currentTarget;
        requestAnimationFrame(() => btn.focus());
      }
    },
    onPointerDown: (e) => {
      if (e.button !== 0) return;
      e.preventDefault();
      const btn = e.currentTarget;
      btn.setPointerCapture?.(e.pointerId);
      let order = items.map((x) => x.id);
      setDrag({ id: item.id, order, keyboard: false });
      const move = (ev: PointerEvent) => {
        const el = document
          .elementsFromPoint(ev.clientX, ev.clientY)
          .find(
            (n) =>
              (n as HTMLElement).dataset?.refId && (n as HTMLElement).dataset.refId !== item.id,
          ) as HTMLElement | undefined;
        const target = el?.dataset.refId;
        if (!target || !peers(order, item.id).includes(target)) return;
        const next = order.filter((x) => x !== item.id);
        const from = order.indexOf(item.id);
        const to = order.indexOf(target);
        next.splice(next.indexOf(target) + (from < to ? 1 : 0), 0, item.id);
        order = next;
        setDrag({ id: item.id, order, keyboard: false });
      };
      const up = () => {
        btn.removeEventListener("pointermove", move);
        btn.removeEventListener("pointerup", up);
        btn.removeEventListener("pointercancel", up);
        commit(order);
        const [pos, total] = position(order, item.id);
        setSaid(t.referenceDropped(nameOf(item.id), pos, total));
        setDrag(null);
      };
      btn.addEventListener("pointermove", move);
      btn.addEventListener("pointerup", up);
      btn.addEventListener("pointercancel", up);
    },
  });

  const update = (next: ReferenceItem) => setItems(items.map((x) => (x.id === next.id ? next : x)));
  const remove = (id: string) => {
    if (p.onRemove) p.onRemove(id);
    else setItems(items.filter((x) => x.id !== id));
  };

  const list = (group: string | null) => {
    const own = group == null ? shown : shown.filter((x) => x.role === group);
    return (
      <ul className="tf-refboard-grid">
        {own.map((item) => (
          <li key={item.id} data-ref-id={item.id}>
            <Tile
              item={item}
              roles={roles}
              roleLabels={p.roleLabels}
              readOnly={p.readOnly}
              onChange={update}
              onRemove={p.readOnly ? undefined : () => remove(item.id)}
              handle={sortable && own.length > 1 ? handleFor(item) : undefined}
            />
          </li>
        ))}
        {p.onUpload && !p.readOnly && (
          <li className="tf-refboard-add">
            <UploadTile
              role={group ?? undefined}
              accept={p.accept ?? "image/*"}
              onUpload={p.onUpload}
              label={group ? t.addReferenceFor(roleLabel(group)) : t.addReference}
            />
          </li>
        )}
      </ul>
    );
  };

  const columns = !!p.groupByRole && p.groupLayout === "columns";
  const groups = groupKeys.map((g) =>
    g == null ? (
      <React.Fragment key="all">{list(null)}</React.Fragment>
    ) : (
      <div key={g} className="tf-refboard-group" role="group" aria-labelledby={`${uid}-${g}`}>
        <h4 className="tf-refboard-head" id={`${uid}-${g}`}>
          {roleLabel(g)}
          <span>{formatNumber(shown.filter((x) => x.role === g).length)}</span>
        </h4>
        {list(g)}
      </div>
    ),
  );

  return (
    <section
      className={cx("tf-refboard", columns && "cols", p.surface && "tf-" + p.surface, p.className)}
      style={p.style}
      aria-label={p.label || t.references}
    >
      {columns ? (
        <div
          className="tf-refboard-groups"
          style={{ "--groups": Math.min(4, groupKeys.length) } as React.CSSProperties}
        >
          {groups}
        </div>
      ) : (
        groups
      )}
      {items.length === 0 && !p.onUpload && <p className="tf-refboard-empty">{t.noReferences}</p>}
      <span id={uid + "-how"} className="tf-sr-only">
        {t.referenceHowToMove}
      </span>
      <span className="tf-sr-only" aria-live="assertive">
        {said}
      </span>
    </section>
  );
}

/* ── ModelCompare ── */
export function ModelCompare(p: ModelCompareProps) {
  const t = useStrings(CREATOR_STUDIO_STRINGS);
  const { formatNumber, formatMoney } = useFormat();
  const uid = useId("mcmp");
  const [winner, setWinner] = useControlled<string | null>(
    p.winner,
    p.defaultWinner ?? null,
    p.onWinnerChange,
  );
  const results = p.results.slice(0, 8);
  return (
    <section
      className={cx("tf-mcmp", p.surface && "tf-" + p.surface, p.className)}
      style={
        {
          ...(p.columns ? { "--mcmp-cols": String(p.columns) } : null),
          ...p.style,
        } as React.CSSProperties
      }
      aria-labelledby={p.prompt ? uid + "-p" : undefined}
      aria-label={p.prompt ? undefined : p.label || t.modelResults}
    >
      {p.prompt && (
        <div className="tf-mcmp-prompt">
          <span>{t.prompt}</span>
          <q id={uid + "-p"}>{p.prompt}</q>
        </div>
      )}
      <ul className="tf-mcmp-grid">
        {results.map((r) => {
          const st: CreatorJobState = r.state ?? (r.src ? "ready" : "queued");
          const won = winner === r.id;
          const openable = !!p.onOpen && st === "ready" && !!r.src;
          return (
            <li key={r.id} className={cx("tf-mcmp-cell", won && "winner", st)}>
              <div
                className={cx("tf-mcmp-media", openable && "openable")}
                style={
                  p.ratio ? ({ aspectRatio: String(p.ratio) } as React.CSSProperties) : undefined
                }
              >
                {st === "ready" && r.src ? (
                  r.before ? (
                    <BeforeAfter
                      before={{ src: r.before, alt: r.beforeAlt ?? t.beforeOf(r.model) }}
                      after={{ src: r.src, alt: r.alt ?? r.model }}
                      label={t.beforeAfterOf(r.model)}
                      ratio={p.ratio ? String(p.ratio) : "1"}
                    />
                  ) : (
                    <img src={r.src} alt={r.alt ?? r.model} loading="lazy" draggable={false} />
                  )
                ) : (
                  <Pending state={st} error={r.error} />
                )}
                {openable && (
                  // over the picture (and the before/after area); the slider's handle stays above it
                  <button
                    type="button"
                    className="tf-mcmp-open"
                    aria-label={t.enlargeResult(r.model)}
                    onClick={() => p.onOpen?.(r.id)}
                  />
                )}
                {won && (
                  <span className="tf-mcmp-badge">
                    <Badge tone="success">
                      <Icon name="trophy" size={12} />
                      {t.winner}
                    </Badge>
                  </span>
                )}
              </div>
              <div className="tf-mcmp-body">
                <b className="tf-mcmp-model">{r.model}</b>
                <dl className="tf-mcmp-stats">
                  {r.durationMs != null && (
                    <div>
                      <dt>{t.durationLabel}</dt>
                      <dd>
                        {t.durationSeconds(
                          formatNumber(r.durationMs / 1000, {
                            maximumFractionDigits: r.durationMs < 10000 ? 1 : 0,
                          }),
                        )}
                      </dd>
                    </div>
                  )}
                  {r.cost != null && (
                    <div>
                      <dt>{t.costLabel}</dt>
                      <dd>
                        {formatMoney(r.cost, r.currency ?? p.currency, {
                          maximumFractionDigits: r.cost < 1 ? 3 : 2,
                        })}
                      </dd>
                    </div>
                  )}
                  {r.size && (
                    <div>
                      <dt>{t.sizeLabel}</dt>
                      <dd>{r.size}</dd>
                    </div>
                  )}
                </dl>
                {r.meta}
                {(p.onWinnerChange || p.winner === undefined) && (
                  <button
                    type="button"
                    className={cx(
                      "tf-btn",
                      "tf-btn-sm",
                      won ? "tf-btn-primary" : "tf-btn-secondary",
                    )}
                    aria-pressed={won}
                    disabled={st !== "ready" || p.readOnly}
                    onClick={() => setWinner(won ? null : r.id)}
                  >
                    <Icon name={won ? "check" : "trophy"} size={14} />
                    {won ? t.winner : t.pickWinner}
                    <span className="tf-sr-only">{`: ${r.model}`}</span>
                  </button>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/* ── PromptField ── */
export function PromptField(p: PromptFieldProps) {
  const t = useStrings(CREATOR_STUDIO_STRINGS);
  const { formatNumber } = useFormat();
  const id = useId("prompt");
  const [value, setValue] = useControlled(p.value, p.defaultValue ?? "", p.onChange);
  const [avoid, setAvoid] = useControlled(p.avoid, p.defaultAvoid ?? [], p.onAvoidChange);
  const ref = React.useRef<HTMLTextAreaElement>(null);
  const over = p.max != null && value.length > p.max;
  const insert = (text: string) => {
    const el = ref.current;
    const start = el ? el.selectionStart : value.length;
    const end = el ? el.selectionEnd : value.length;
    const next = value.slice(0, start) + text + value.slice(end);
    setValue(next);
    requestAnimationFrame(() => {
      if (!el) return;
      el.focus();
      const at = start + text.length;
      el.setSelectionRange(at, at);
    });
  };
  // "replace": the whole text, through the browser's editing so its undo history keeps the old text
  const [said, setSaid] = React.useState("");
  const replace = (text: string, title?: string) => {
    const el = ref.current;
    let done = false;
    if (el && typeof document.execCommand === "function") {
      el.focus();
      el.select();
      try {
        done = document.execCommand("insertText", false, text);
      } catch {
        done = false;
      }
    }
    // no editing command (old browsers, tests): set the value directly
    if (!done || (el && el.value !== text)) setValue(text);
    if (title) setSaid(t.promptReplaced(title));
  };
  const put = (text: string, title?: string) =>
    p.libraryMode === "replace" ? replace(text, title) : insert(text);
  const count = formatNumber(value.length);
  const library = p.library;
  return (
    <div className={cx("tf-promptf", p.className)} style={p.style}>
      <FormField
        id={id}
        label={p.label ?? t.prompt}
        required={p.required}
        hint={p.hint}
        error={
          p.error ?? (over ? t.promptTooLong(formatNumber(value.length - (p.max ?? 0))) : undefined)
        }
      >
        <div className={cx("tf-promptf-box", over && "over", p.disabled && "disabled")}>
          <textarea
            ref={ref}
            id={id}
            name={p.name}
            className="tf-promptf-input"
            rows={p.rows ?? 4}
            value={value}
            placeholder={p.placeholder}
            disabled={p.disabled}
            required={p.required}
            aria-invalid={over || !!p.error || undefined}
            aria-describedby={`${id}-count ${id}-verb`}
            onChange={(e) => setValue(e.target.value)}
          />
          <div className="tf-promptf-foot">
            {p.verbatim !== false && (
              <span className="tf-promptf-verbatim" id={`${id}-verb`}>
                <Icon name="quote" size={12} />
                {t.usedVerbatim}
              </span>
            )}
            <span className="tf-promptf-tools">
              {library && library.length > 0 ? (
                <Popover
                  align="end"
                  width={300}
                  role="dialog"
                  label={t.insertFromLibrary}
                  trigger={({ open, toggle }) => (
                    <button
                      type="button"
                      className="tf-promptf-lib"
                      aria-expanded={open}
                      aria-haspopup="dialog"
                      disabled={p.disabled}
                      onClick={toggle}
                    >
                      <Icon name="book" size={14} />
                      {t.insertFromLibrary}
                    </button>
                  )}
                >
                  {({ close }) => (
                    <ul className="tf-promptf-library">
                      {library.map((entry) => (
                        <li key={entry.id}>
                          <button
                            type="button"
                            onClick={() => {
                              close();
                              put(entry.text, entry.title);
                              p.onInsert?.(entry);
                            }}
                          >
                            <b>{entry.title}</b>
                            <span>{entry.text}</span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </Popover>
              ) : p.onLibrary ? (
                <button
                  type="button"
                  className="tf-promptf-lib"
                  disabled={p.disabled}
                  onClick={() => p.onLibrary?.((text) => put(text))}
                >
                  <Icon name="book" size={14} />
                  {t.insertFromLibrary}
                </button>
              ) : null}
              <span
                id={`${id}-count`}
                className={cx("tf-promptf-count", over && "over")}
                aria-label={
                  p.max != null ? t.charsOfMax(count, formatNumber(p.max)) : t.chars(count)
                }
              >
                {p.max != null ? `${count} / ${formatNumber(p.max)}` : count}
              </span>
            </span>
          </div>
        </div>
      </FormField>
      {p.libraryMode === "replace" && (
        <span className="tf-sr-only" aria-live="polite">
          {said}
        </span>
      )}
      {p.variables && p.variables.length > 0 && (
        <div className="tf-promptf-vars" role="group" aria-label={t.variables}>
          <span className="tf-promptf-varlabel" aria-hidden>
            {t.variables}
          </span>
          {p.variables.map((v) => {
            const token = `{${v.name}}`;
            const used = value.includes(token);
            return (
              <button
                key={v.name}
                type="button"
                className={cx("tf-chip", "tf-promptf-var", used && "used")}
                title={v.hint ?? t.insertVariable(v.label ?? v.name)}
                disabled={p.disabled}
                onClick={() => insert(token)}
              >
                {used && <Icon name="check" size={12} />}
                <span className="tf-mono">{token}</span>
                <span className="tf-sr-only">
                  {`, ${t.insertVariable(v.label ?? v.name)}${used ? `, ${t.variableUsed}` : ""}`}
                </span>
              </button>
            );
          })}
        </div>
      )}
      {p.avoid !== undefined || p.defaultAvoid !== undefined || p.onAvoidChange ? (
        <TagInput
          className="tf-promptf-avoid"
          label={t.avoid}
          hint={t.avoidHint}
          placeholder={t.avoidPlaceholder}
          value={avoid}
          onChange={setAvoid}
        />
      ) : null}
    </div>
  );
}
