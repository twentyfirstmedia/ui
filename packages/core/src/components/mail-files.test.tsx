// @vitest-environment jsdom
/**
 * 0.17: follow-ups from apps' drive and webmail (Modal over the page, rights per file, upload
 * notes, list columns, FilePicker; MailHtml strictness, InboxList hits, density, range and keys,
 * MailThread open state, MailFolders counts and refusals, MailComposer as text, AccountSwitcher
 * by keyboard, filters, rules, auto reply with times, signature preview, MailWorkspace).
 */
import * as React from "react";
import { act, cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, beforeAll, describe, expect, it, onTestFinished, vi } from "vitest";
import { UIProvider } from "../provider.js";
import {
  AccountSwitcher,
  AutoReplyEditor,
  FileBrowser,
  FilePicker,
  InboxList,
  MailComposer,
  MailFilterBar,
  MailFolders,
  MailHtml,
  MailRulesEditor,
  MailThread,
  MailWorkspace,
  Modal,
  SignatureEditor,
} from "./index.js";
import type { AutoReplyValue, FilePickerEntry, MailDraft, MailFolder, MailRule } from "./types.js";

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
  Element.prototype.scrollIntoView ??= () => {};
});
afterEach(cleanup);

describe("Modal over the page", () => {
  it("lies in a portal over the page and closes from its backdrop; inline stays in place", () => {
    const onClose = vi.fn();
    const { container } = render(
      <div>
        <Modal title="New folder" onClose={onClose} />
        <Modal inline title="Demo" />
      </div>,
    );
    const overlay = document.querySelector(".tf-overlay") as HTMLElement;
    expect(overlay).toBeTruthy();
    expect(container.contains(overlay)).toBe(false);
    expect(within(overlay).getByRole("dialog", { name: "New folder" })).toBeTruthy();
    fireEvent.click(overlay.querySelector(".tf-backdrop")!);
    expect(onClose).toHaveBeenCalled();
    expect(container.querySelector(".tf-modal-wrap .tf-modal")).toBeTruthy();
  });
});

describe("FileBrowser rights, notes and columns", () => {
  const items = [
    { id: "a", name: "Plan.pdf", owner: "Ana" },
    { id: "b", name: "Locked.pdf", canRename: false, canMove: false, canTrash: false },
  ];
  const base = {
    items,
    onRename: vi.fn(),
    onTrash: vi.fn(),
    onMove: vi.fn(),
    folders: [{ id: "f", name: "Archive" }],
  };

  it("leaves the actions an item does not allow out of its menu and the bulk bar", () => {
    render(<FileBrowser {...base} defaultView="list" />);
    fireEvent.click(screen.getByRole("button", { name: "Actions for Locked.pdf" }));
    const menu = screen.getByRole("menu");
    expect(within(menu).queryByText("Rename")).toBeNull();
    expect(within(menu).queryByText("Move to")).toBeNull();
    expect(within(menu).queryByText("Move to trash")).toBeNull();
    expect(within(menu).getByText("Open")).toBeTruthy();
    fireEvent.keyDown(menu, { key: "Escape" });
    fireEvent.click(screen.getByRole("checkbox", { name: "Select Plan.pdf" }));
    const bar = () => document.querySelector(".tf-bulkbar") as HTMLElement;
    expect(within(bar()).getByText("Move to trash")).toBeTruthy();
    fireEvent.click(screen.getByRole("checkbox", { name: "Select Locked.pdf" }));
    expect(within(bar()).queryByText("Move to trash")).toBeNull();
    expect(within(bar()).queryByText("Move")).toBeNull();
  });

  it("refuses F2 and Delete on an item that does not allow them", () => {
    render(<FileBrowser {...base} defaultView="list" />);
    const locked = screen.getByText("Locked.pdf").closest("button")!;
    fireEvent.keyDown(locked, { key: "F2" });
    expect(screen.queryByRole("textbox", { name: "New name for Locked.pdf" })).toBeNull();
    fireEvent.keyDown(locked, { key: "Delete" });
    expect(screen.queryByRole("alertdialog")).toBeNull();
  });

  it("shows an upload's note in place of the percent and the app's columns in the list", () => {
    render(
      <FileBrowser
        items={items}
        defaultView="list"
        onUpload={() => {}}
        uploads={[{ id: "u", name: "Big.zip", progress: 85, note: "Being checked" }]}
        columns={[{ id: "owner", label: "Owner", value: (i) => (i as { owner?: string }).owner }]}
      />,
    );
    expect(screen.getByText("Being checked")).toBeTruthy();
    expect(screen.queryByText("85%")).toBeNull();
    expect(screen.getByText("Owner")).toBeTruthy();
    expect(screen.getByText("Ana")).toBeTruthy();
    const list = document.querySelector(".tf-fb-items") as HTMLElement;
    expect(list.className).toContain("with-cols");
    expect(list.style.getPropertyValue("--fb-cols")).toBe("3");
  });
});

describe("FilePicker", () => {
  const tree: Record<string, FilePickerEntry[]> = {
    "shared:": [
      { id: "p", name: "Projects" },
      { id: "r", name: "Report.pdf", kind: "pdf", meta: "2 MB" },
    ],
    "shared:p": [
      { id: "p1", name: "Alpha", hasChildren: false },
      { id: "doc", name: "Brief.docx", kind: "doc" },
    ],
  };
  const load = (parent: string | null, root?: string) => tree[`${root}:${parent ?? ""}`] || [];

  it("picks a folder, or the place itself, with the trail above it", async () => {
    const onPick = vi.fn();
    render(
      <FilePicker
        inline
        load={load}
        roots={[
          { id: "shared", label: "Shared folder" },
          { id: "other", label: "Other" },
        ]}
        onPick={onPick}
      />,
    );
    expect(screen.getByRole("radiogroup", { name: "Places" })).toBeTruthy();
    await screen.findByText("Projects");
    // files are not listed when picking a folder
    expect(screen.queryByText("Report.pdf")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Choose" }));
    expect(onPick).toHaveBeenLastCalledWith(
      expect.objectContaining({ id: "shared", name: "Shared folder" }),
      [],
    );
    fireEvent.click(screen.getByRole("button", { name: "Open Projects" }));
    await screen.findByText("Alpha");
    fireEvent.click(screen.getByRole("radio", { name: "Alpha" }));
    fireEvent.click(screen.getByRole("button", { name: "Choose" }));
    expect(onPick).toHaveBeenLastCalledWith(expect.objectContaining({ id: "p1" }), [
      expect.objectContaining({ id: "shared" }),
      expect.objectContaining({ id: "p" }),
    ]);
  });

  it("picks a file: folders open, files are the choices", async () => {
    const onPick = vi.fn();
    render(
      <FilePicker
        inline
        pick="file"
        load={load}
        roots={[{ id: "shared", label: "S" }]}
        onPick={onPick}
      />,
    );
    expect(screen.getByRole("dialog", { name: "Choose a file" })).toBeTruthy();
    await screen.findByText("Report.pdf");
    expect(screen.getByText("2 MB")).toBeTruthy();
    const choose = screen.getByRole("button", { name: "Choose" }) as HTMLButtonElement;
    expect(choose.disabled).toBe(true);
    fireEvent.click(screen.getByText("Projects").closest("button")!);
    fireEvent.click(await screen.findByRole("radio", { name: "Brief.docx" }));
    fireEvent.click(choose);
    expect(onPick).toHaveBeenCalledWith(expect.objectContaining({ id: "doc" }), [
      expect.objectContaining({ id: "shared" }),
      expect.objectContaining({ id: "p" }),
    ]);
  });

  it("reports a level that fails to load", async () => {
    render(<FilePicker inline load={() => Promise.reject(new Error("no"))} onPick={() => {}} />);
    expect((await screen.findByRole("alert")).textContent).toContain("could not be loaded");
  });
});

describe("MailHtml strictness", () => {
  it("allows cid: only on request and takes the blocked note from the app", () => {
    const html = '<img src="https://x.example/p.gif">';
    const { container, rerender } = render(
      <MailHtml html={html} blockedLabel={(n) => `${n} blocked: the sender would see it opened`} />,
    );
    const frame = () => container.querySelector("iframe")!.getAttribute("srcdoc") || "";
    expect(frame()).toContain("img-src data:;");
    expect(screen.getByText("1 blocked: the sender would see it opened")).toBeTruthy();
    rerender(<MailHtml html={html} allowCid />);
    expect(frame()).toContain("img-src data: cid:;");
  });
});

describe("InboxList", () => {
  const items = [
    { id: 1, from: "Ana", subject: "Invoice April", snippet: "Your invoice is ready" },
    { id: 2, from: "Bo", subject: "Lunch", snippet: "Tomorrow?" },
    { id: 3, from: "Cy", subject: "Invoice May", snippet: "Paid" },
    { id: 4, from: "Di", subject: "News", snippet: "Weekly" },
  ];

  it("marks search hits from ranges and takes a node as the snippet", () => {
    const { container } = render(
      <InboxList
        items={[
          { ...items[0]!, highlight: { subject: [[0, 7]], snippet: [[5, 12]] } },
          { ...items[1]!, snippet: <em>own node</em> },
        ]}
      />,
    );
    const marks = Array.from(container.querySelectorAll("mark")).map((m) => m.textContent);
    expect(marks).toEqual(["Invoice", "invoice"]);
    expect(screen.getByText("own node").tagName).toBe("EM");
  });

  it("is compact on request, named and busy, with a data-id per row", () => {
    const { container } = render(
      <InboxList items={items} selectable density="compact" label="Inbox, 4 messages" busy />,
    );
    expect(container.querySelector(".tf-inboxlist.compact")).toBeTruthy();
    const list = screen.getByRole("list", { name: "Inbox, 4 messages" });
    expect(list.getAttribute("aria-busy")).toBe("true");
    expect(container.querySelectorAll("[data-id]")).toHaveLength(4);
  });

  it("ticks a range with Shift from the row ticked last", () => {
    const onChange = vi.fn();
    render(<InboxList items={items} selectable onCheckedChange={onChange} />);
    fireEvent.click(screen.getByRole("checkbox", { name: "Select Lunch" }));
    expect(onChange).toHaveBeenLastCalledWith([2], { id: 2, checked: true, range: false });
    fireEvent.click(screen.getByRole("checkbox", { name: "Select News" }), { shiftKey: true });
    expect(onChange).toHaveBeenLastCalledWith([2, 3, 4], { id: 4, checked: true, range: true });
    fireEvent.click(screen.getByRole("checkbox", { name: "Select Lunch" }), { shiftKey: true });
    expect(onChange).toHaveBeenLastCalledWith([], { id: 2, checked: false, range: true });
  });

  it("moves between rows with the arrow keys and focuses a row by id", () => {
    const { rerender } = render(<InboxList items={items} selectable />);
    const open = (subject: string) => screen.getByText(subject).closest("button")!;
    open("Invoice April").focus();
    fireEvent.keyDown(open("Invoice April"), { key: "ArrowDown" });
    expect(document.activeElement).toBe(open("Lunch"));
    fireEvent.keyDown(open("Lunch"), { key: "End" });
    expect(document.activeElement).toBe(open("News"));
    // letters stay with the app (J/K)
    fireEvent.keyDown(open("News"), { key: "j" });
    expect(document.activeElement).toBe(open("News"));
    rerender(<InboxList items={items} selectable focusId={3} />);
    expect(document.activeElement).toBe(open("Invoice May"));
    // a row that is not there yet is focused when it arrives
    rerender(<InboxList items={items} selectable focusId={5} />);
    rerender(
      <InboxList
        items={[...items, { id: 5, from: "Ed", subject: "Late" }]}
        selectable
        focusId={5}
      />,
    );
    expect(document.activeElement).toBe(open("Late"));
  });

  it("moves with the arrow keys in the plain list too", () => {
    render(<InboxList items={items} />);
    const rows = screen.getAllByRole("listitem");
    rows[0]!.focus();
    fireEvent.keyDown(rows[0]!, { key: "ArrowDown" });
    expect(document.activeElement).toBe(rows[1]);
  });
});

describe("MailThread open state", () => {
  const msgs = [
    { id: "a", from: "Ana", body: <p>First body</p>, snippet: "First" },
    { id: "b", from: "Bo", body: <p>Second body</p>, snippet: "Second" },
  ];

  it("opens defaultOpen, reports changes and opens a message that arrives", () => {
    const onOpen = vi.fn();
    const { rerender } = render(
      <MailThread
        subject="S"
        messages={msgs}
        defaultOpen={["a"]}
        onOpenChange={onOpen}
        label="Conversation with 2 messages"
      />,
    );
    expect(screen.getByRole("region", { name: "Conversation with 2 messages" })).toBeTruthy();
    expect(screen.getByText("First body")).toBeTruthy();
    expect(screen.queryByText("Second body")).toBeNull();
    fireEvent.click(screen.getByText("Bo").closest("button")!);
    expect(onOpen).toHaveBeenLastCalledWith(["a", "b"]);
    rerender(
      <MailThread
        subject="S"
        messages={[...msgs, { id: "c", from: "Cy", body: <p>Third body</p> }]}
        onOpenChange={onOpen}
      />,
    );
    expect(screen.getByText("Third body")).toBeTruthy();
    expect(onOpen).toHaveBeenLastCalledWith(["a", "b", "c"]);
  });

  it("follows `open` when controlled", () => {
    const { rerender } = render(<MailThread subject="S" messages={msgs} open={["a"]} />);
    expect(screen.getByText("First body")).toBeTruthy();
    expect(screen.queryByText("Second body")).toBeNull();
    rerender(<MailThread subject="S" messages={msgs} open={["b"]} />);
    expect(screen.queryByText("First body")).toBeNull();
    expect(screen.getByText("Second body")).toBeTruthy();
  });
});

describe("MailFolders", () => {
  const folders: MailFolder[] = [
    { id: "inbox", label: "Inbox", role: "inbox", unread: 3, href: "/mail/inbox" },
    {
      id: "drafts",
      label: "Drafts",
      role: "drafts",
      count: 2,
      countTone: "signal",
      countLabel: "2 drafts from agents waiting",
    },
    { id: "own", label: "Clients", children: [{ id: "own2", label: "Acme" }] },
    { id: "trash", label: "Trash", role: "trash" },
  ];

  it("shows counts that are not unread mail, in the signal colour, read out in the app's words", () => {
    const { container } = render(<MailFolders folders={folders} />);
    expect(container.querySelector(".tf-nav-count.signal")?.textContent).toBe("2");
    expect(screen.getByText(", 2 drafts from agents waiting")).toBeTruthy();
    expect(screen.getByText(", 3 unread")).toBeTruthy();
  });

  it("does not follow a folder's link when onSelect handles the pick", () => {
    const onSelect = vi.fn();
    render(<MailFolders folders={folders} onSelect={onSelect} />);
    const link = screen.getByRole("link", { name: /Inbox/ });
    const ev = new MouseEvent("click", { bubbles: true, cancelable: true });
    link.dispatchEvent(ev);
    expect(ev.defaultPrevented).toBe(true);
    expect(onSelect).toHaveBeenCalledWith("inbox");
    const withMeta = new MouseEvent("click", { bubbles: true, cancelable: true, metaKey: true });
    link.dispatchEvent(withMeta);
    expect(withMeta.defaultPrevented).toBe(false);
  });

  it("keeps the editor open with the server's refusal, then saves with a parent", async () => {
    let calls = 0;
    const onCreate = vi.fn(async () =>
      ++calls === 1 ? "A folder with this name exists" : undefined,
    );
    render(
      <MailFolders
        folders={folders}
        onCreate={onCreate}
        parentPicker
        canCreateIn={(f) => !f.role}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "New folder" }));
    const input = screen.getByRole("textbox", { name: "New folder" });
    const parent = screen.getByRole("combobox", { name: "Inside" }) as HTMLSelectElement;
    expect(Array.from(parent.options).map((o) => o.textContent)).toEqual([
      "Top level",
      "Clients",
      "Clients / Acme",
    ]);
    fireEvent.change(parent, { target: { value: "own" } });
    fireEvent.change(input, { target: { value: "Acme" } });
    fireEvent.keyDown(input, { key: "Enter" });
    expect(onCreate).toHaveBeenLastCalledWith("Acme", "own");
    expect((await screen.findByRole("alert")).textContent).toBe("A folder with this name exists");
    expect(input.getAttribute("aria-invalid")).toBe("true");
    fireEvent.change(input, { target: { value: "Acme 2" } });
    fireEvent.keyDown(input, { key: "Enter" });
    await waitFor(() => expect(screen.queryByRole("textbox", { name: "New folder" })).toBeNull());
    expect(onCreate).toHaveBeenLastCalledWith("Acme 2", "own");
  });

  it("offers 'New folder inside' only where allowed and says what a confirmation costs", () => {
    render(
      <MailFolders
        folders={folders}
        onCreate={() => {}}
        onEmpty={() => {}}
        canCreateIn={(f) => !f.role}
        confirmMessage={(f, kind) => `${kind}: 12 mails in ${f.label} go`}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Actions for Trash" }));
    const menu = screen.getByRole("menu");
    expect(within(menu).queryByText("New folder inside")).toBeNull();
    fireEvent.click(within(menu).getByText("Empty folder"));
    expect(screen.getByText("empty: 12 mails in Trash go")).toBeTruthy();
  });
});

describe("MailComposer as plain text", () => {
  it("writes text, folds the quote, shows attachment states and closes keeping the draft", () => {
    const onChange = vi.fn();
    const onClose = vi.fn();
    render(
      <MailComposer
        format="text"
        senders={[{ address: "agent@example.com", name: "Support" }]}
        quote={"> Hello\n> earlier"}
        onChange={onChange}
        onClose={onClose}
        signatureUnavailable="This address has no signature"
        defaultValue={{
          attachments: [
            { id: "1", name: "scan.png", progress: 0.4, note: "Being checked", thumb: "data:," },
            { id: "2", name: "a.pdf", note: "Checked" },
          ],
        }}
      />,
    );
    const from = screen.getByLabelText("From") as HTMLInputElement;
    expect(from.tagName).toBe("INPUT");
    expect(from.readOnly).toBe(true);
    expect(from.value).toBe("Support <agent@example.com>");
    fireEvent.change(screen.getByRole("textbox", { name: "Message" }), {
      target: { value: "Plain *text*" },
    });
    expect((onChange.mock.lastCall![0] as MailDraft).text).toBe("Plain *text*");
    expect(screen.queryByText(/earlier/)).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Show quoted text" }));
    expect(screen.getByText(/earlier/)).toBeTruthy();
    expect(screen.getByText("Being checked")).toBeTruthy();
    expect(screen.getByText("Checked")).toBeTruthy();
    expect(document.querySelector(".tf-mcomp-file-thumb")).toBeTruthy();
    const sig = screen.getByRole("switch", { name: "Signature" }) as HTMLInputElement;
    expect(sig.disabled).toBe(true);
    expect(screen.getByText("This address has no signature")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Close and keep the draft" }));
    expect(onClose).toHaveBeenCalled();
  });

  it("offers quick choices before the date and time of Send later", () => {
    const onSchedule = vi.fn();
    render(
      <UIProvider timeZone="Europe/Berlin">
        <MailComposer
          onSend={() => {}}
          onSchedule={onSchedule}
          defaultValue={{ to: [{ address: "a@example.com" }] }}
        />
      </UIProvider>,
    );
    fireEvent.click(screen.getByRole("button", { name: "Send later" }));
    fireEvent.click(screen.getByText("Tomorrow morning"));
    const at = onSchedule.mock.lastCall![1] as Date;
    const hour = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Europe/Berlin",
      hour: "numeric",
      hourCycle: "h23",
    }).format(at);
    expect(hour).toBe("08");
    expect(at.getTime()).toBeGreaterThan(Date.now());
  });

  it("hides the quick choices with scheduleOptions={false}", () => {
    render(
      <MailComposer
        onSend={() => {}}
        onSchedule={() => {}}
        scheduleOptions={false}
        defaultValue={{ to: [{ address: "a@example.com" }] }}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Send later" }));
    expect(screen.queryByText("Tomorrow morning")).toBeNull();
  });
});

describe("AccountSwitcher by keyboard", () => {
  const accounts = [
    { id: "m1", address: "hello@alpha.io", domain: "alpha.io", unread: 2 },
    {
      id: "m2",
      address: "sales@alpha.io",
      domain: "alpha.io",
      note: "Not syncing",
      tone: "danger" as const,
    },
    { id: "m3", address: "team@beta.de", domain: "beta.de" },
  ];

  it("opens with ⌘⇧A, groups by domain, moves with the arrows and picks by id with ↵", () => {
    // jsdom has no layout: give every element a size, as a browser would for a shown switcher
    const rect = vi
      .spyOn(Element.prototype, "getBoundingClientRect")
      .mockReturnValue({ width: 200, height: 40 } as DOMRect);
    onTestFinished(() => rect.mockRestore());
    const onChange = vi.fn();
    const onHighlight = vi.fn();
    render(
      <AccountSwitcher
        accounts={accounts}
        value={null}
        onChange={onChange}
        onHighlight={onHighlight}
        groupByDomain
        shortcut
      />,
    );
    act(() => {
      fireEvent.keyDown(document, { key: "A", metaKey: true, shiftKey: true });
    });
    const search = screen.getByRole("combobox", { name: "Find an address" });
    expect(document.activeElement).toBe(search);
    expect(screen.getByRole("group", { name: "alpha.io" })).toBeTruthy();
    expect(screen.getByRole("group", { name: "beta.de" })).toBeTruthy();
    expect(screen.getByText("Not syncing").className).toContain("tone-danger");
    fireEvent.keyDown(search, { key: "ArrowDown" });
    fireEvent.keyDown(search, { key: "ArrowDown" });
    expect(onHighlight).toHaveBeenLastCalledWith("m2");
    const active = search.getAttribute("aria-activedescendant")!;
    expect(document.getElementById(active)?.textContent).toContain("sales@alpha.io");
    fireEvent.keyDown(search, { key: "Enter" });
    expect(onChange).toHaveBeenCalledWith("m2");
  });

  it("filters as you type and picks the first hit", () => {
    const onChange = vi.fn();
    render(<AccountSwitcher accounts={accounts} onChange={onChange} />);
    fireEvent.click(screen.getByRole("button", { expanded: false }));
    const search = screen.getByRole("combobox", { name: "Find an address" });
    fireEvent.change(search, { target: { value: "beta" } });
    fireEvent.keyDown(search, { key: "Enter" });
    expect(onChange).toHaveBeenCalledWith("m3");
  });
});

describe("MailFilterBar with the app's filters", () => {
  it("shows only the app's toggles and its chips, removed one by one or all at once", () => {
    const remove = vi.fn();
    const onChange = vi.fn();
    render(
      <MailFilterBar
        toggles={["unread"]}
        defaultValue={{ unread: true }}
        onChange={onChange}
        chips={[{ id: "p", label: "Project: Alpha", onRemove: remove }]}
      />,
    );
    expect(screen.getByRole("button", { name: "Unread" })).toBeTruthy();
    expect(screen.queryByRole("button", { name: "Starred" })).toBeNull();
    expect(screen.queryByRole("button", { name: "With attachments" })).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Remove filter Project: Alpha" }));
    expect(remove).toHaveBeenCalledTimes(1);
    fireEvent.click(screen.getByRole("button", { name: /Clear/ }));
    expect(onChange).toHaveBeenLastCalledWith({});
    expect(remove).toHaveBeenCalledTimes(2);
  });
});

describe("MailRulesEditor with the app's rules", () => {
  const rules: MailRule[] = [
    {
      id: "r1",
      name: "First",
      conditions: [{ field: "from", op: "contains", value: "a" }],
      actions: [{ type: "move", value: "" }],
    },
    {
      id: "r2",
      name: "Second",
      conditions: [{ field: "subject", op: "contains", value: "b" }],
      actions: [{ type: "star" }],
    },
  ];

  it("offers only the app's fields, operators and actions, stops and reorders", () => {
    const onChange = vi.fn();
    render(
      <MailRulesEditor
        defaultValue={rules}
        onChange={onChange}
        fields={["from", "to", "subject"]}
        ops={["contains"]}
        actionTypes={["move", "markRead", "star"]}
        stopOption
        reorderable
      />,
    );
    const first = screen.getByRole("region", { name: "First" });
    const opts = (name: string) =>
      Array.from(
        (within(first).getAllByRole("combobox", { name })[0] as HTMLSelectElement).options,
      ).map((o) => o.value);
    expect(opts("Field")).toEqual(["from", "to", "subject"]);
    expect(opts("Condition")).toEqual(["contains"]);
    expect(opts("Action")).toEqual(["move", "markRead", "star"]);
    fireEvent.click(within(first).getByRole("checkbox"));
    expect((onChange.mock.lastCall![0] as MailRule[])[0]!.stop).toBe(true);
    expect(
      (within(first).getByRole("button", { name: "Move First up" }) as HTMLButtonElement).disabled,
    ).toBe(true);
    fireEvent.click(within(first).getByRole("button", { name: "Move First down" }));
    expect((onChange.mock.lastCall![0] as MailRule[]).map((r) => r.id)).toEqual(["r2", "r1"]);
  });
});

describe("AutoReplyEditor with times", () => {
  it("picks start and end as moments in the provider's zone, without contacts, with the app's hint", () => {
    const onChange = vi.fn();
    const start = new Date("2026-12-01T08:30:00Z"); // 09:30 in Berlin
    render(
      <UIProvider timeZone="Europe/Berlin">
        <AutoReplyEditor
          withTime
          contactsOnly={false}
          hint="Replies once per sender and day."
          defaultValue={{ enabled: true, message: "Away", start }}
          onChange={onChange}
        />
      </UIProvider>,
    );
    const from = screen.getByLabelText("From") as HTMLInputElement;
    expect(from.type).toBe("datetime-local");
    expect(from.value).toBe("2026-12-01T09:30");
    fireEvent.change(screen.getByLabelText("Until"), { target: { value: "2026-12-05T18:00" } });
    const v = onChange.mock.lastCall![0] as AutoReplyValue;
    expect((v.end as Date).toISOString()).toBe("2026-12-05T17:00:00.000Z");
    expect(screen.queryByText("Only reply to my contacts")).toBeNull();
    expect(screen.getByText("Replies once per sender and day.")).toBeTruthy();
  });
});

describe("SignatureEditor preview", () => {
  it("shows the app's preview as the mail sends it", () => {
    render(
      <SignatureEditor
        defaultValue={{ name: "Ana", company: "Alpha" }}
        preview={(v) => <pre>{`-- \n${v.name}\n${v.company}`}</pre>}
      />,
    );
    expect(screen.getByText(/Ana\s+Alpha/).tagName).toBe("PRE");
    expect(screen.queryByText("—")).toBeNull();
  });
});

describe("MailWorkspace", () => {
  it("shows the reader after a mail is opened and goes back to the list and the folders", () => {
    const onView = vi.fn();
    const { container } = render(
      <MailWorkspace
        label="Mail"
        onViewChange={onView}
        folders={<MailFolders folders={[{ id: "inbox", label: "Inbox", role: "inbox" }]} />}
        list={<InboxList items={[{ id: 1, from: "Ana", subject: "Hi" }]} />}
      />,
    );
    expect(screen.getByRole("region", { name: "Mail" })).toBeTruthy();
    expect(container.querySelector(".tf-mailws.view-list.with-folders")).toBeTruthy();
    expect(screen.getByText("No message open")).toBeTruthy();
    fireEvent.click(screen.getByText("Hi").closest("button")!);
    expect(onView).toHaveBeenLastCalledWith("reader");
    expect(container.querySelector(".tf-mailws.view-reader")).toBeTruthy();
    const backs = screen.getAllByRole("button", { name: "Back to the list" });
    fireEvent.click(backs[backs.length - 1]!);
    expect(container.querySelector(".tf-mailws.view-list")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Folders" }));
    expect(container.querySelector(".tf-mailws.view-folders")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: /Inbox/ }));
    expect(onView).toHaveBeenLastCalledWith("list");
  });
});
