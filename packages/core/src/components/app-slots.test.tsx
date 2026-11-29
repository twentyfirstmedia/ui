// @vitest-environment jsdom
/**
 * 0.16: options and slots for apps with many agents, mail, calendars and files (shell, chat,
 * approvals, previews, time zone, files, webmail, settings and sign-in).
 */
import * as React from "react";
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { UIProvider, useFormat } from "../provider.js";
import { fromZoned, toZoned } from "../format.js";
import {
  AgentNetwork,
  AppShell,
  AppearanceMenu,
  ApprovalCard,
  ApprovalInbox,
  AuthCard,
  CalendarView,
  ChangePreview,
  ChatList,
  ChatMessage,
  ChatWorkspace,
  CommandPreview,
  Composer,
  DaySeparator,
  DocumentPreview,
  EventInvite,
  EventPreview,
  FileBrowser,
  InboxList,
  MailThread,
  MessagePreview,
  MoneyPreview,
  NotificationCenter,
  SecretField,
  SettingsLayout,
  SettingsRow,
  StatusScreen,
  Tabs,
} from "./index.js";
import type { AgentNetworkNode, NotificationItem, SidebarGroup } from "./types.js";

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
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

/** Makes every element measure as `width` wide (components that pick a phone layout by width). */
function narrow(width = 390) {
  vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockReturnValue({
    width,
    height: 600,
    top: 0,
    left: 0,
    right: width,
    bottom: 600,
    x: 0,
    y: 0,
    toJSON: () => ({}),
  } as DOMRect);
}

/* ── 11a: the shell ── */
const GROUPS: SidebarGroup[] = [
  {
    items: [
      { id: "city", label: "City", icon: "home", href: "/" },
      { id: "chats", label: "Chats", icon: "mail", href: "/chats" },
      { id: "approvals", label: "Approvals", icon: "check", href: "/approvals", count: 3 },
      { id: "mail", label: "Mail", icon: "mail", href: "/mail" },
      { id: "files", label: "Files", icon: "file", href: "/files" },
      { id: "costs", label: "Costs", icon: "chart", href: "/costs" },
    ],
  },
];

describe("AppShell", () => {
  it("takes the app's own tabs and puts the rest behind More", () => {
    render(
      <AppShell
        navigation="sidebar"
        sidebarGroups={GROUPS}
        dock={false}
        tabBar={{ items: ["city", "chats", "approvals", "mail"] }}
      />,
    );
    const bar = document.querySelector(".tf-shell-tabbar") as HTMLElement;
    expect(
      within(bar)
        .getAllByRole("link")
        .map((a) => a.textContent),
    ).toEqual(["City", "Chats", "3Approvals", "Mail"]);
    fireEvent.click(within(bar).getByRole("button", { name: "More" }));
    const sheet = screen.getByRole("dialog", { name: "More pages" });
    expect(
      within(sheet)
        .getAllByRole("link")
        .map((a) => a.textContent),
    ).toEqual(["Files", "Costs"]);
  });

  it("links the brand home and shows the mark alone when collapsed", () => {
    render(
      <AppShell
        navigation="sidebar"
        sidebarGroups={GROUPS}
        dock={false}
        brand="Northwind"
        brandHref="/"
        brandMark={<svg data-mark="" />}
        sidebar={{ collapsed: true }}
      />,
    );
    const links = screen.getAllByRole("link", { name: "Northwind" });
    expect(links.every((a) => a.getAttribute("href") === "/")).toBe(true);
    // collapsed: the mark alone, still named by the brand
    expect(links.some((a) => a.textContent === "" && a.querySelector("[data-mark]"))).toBe(true);
  });

  it("puts the app's rows into the look menu", () => {
    render(
      <AppearanceMenu
        value={{ theme: "light", density: "auto", surface: "solid", motion: "standard" }}
        rows={["theme", "layout", "density"]}
        extraRows={[
          { id: "layout", label: "Layout", node: <button type="button">Classic</button> },
        ]}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Appearance" }));
    const labels = Array.from(document.querySelectorAll(".tf-appearance-label")).map(
      (l) => l.textContent,
    );
    expect(labels).toEqual(["Theme", "Layout", "Density"]);
    expect(screen.getByRole("button", { name: "Classic" })).toBeTruthy();
  });
});

describe("NotificationCenter filters", () => {
  const items: NotificationItem[] = [
    { id: 1, icon: "check", title: "Approve the refund", kind: "approval", unread: true },
    { id: 2, icon: "x", title: "Run failed", kind: "error" },
    { id: 3, icon: "mail", title: "New mail" },
  ];
  it("filters by the app's own kinds", () => {
    render(
      <NotificationCenter
        defaultOpen
        sheet={false}
        items={items}
        filters={[
          { id: "all", label: "All" },
          { id: "approvals", label: "Approvals", match: (n) => n.kind === "approval", count: 1 },
          { id: "errors", label: "Errors", match: (n) => n.kind === "error" },
        ]}
      />,
    );
    const tabs = screen.getByRole("tablist", { name: "Filter notifications" });
    expect(within(tabs).getAllByRole("tab")).toHaveLength(3);
    expect(within(tabs).getByRole("tab", { name: /^Approvals, ?1$/ })).toBeTruthy();
    fireEvent.click(within(tabs).getByRole("tab", { name: "Errors" }));
    expect(screen.queryByText("Approve the refund")).toBeNull();
    expect(screen.getByText("Run failed")).toBeTruthy();
  });
});

/* ── 11b: many agents ── */
const NET: AgentNetworkNode = {
  id: "brain",
  name: "Main",
  children: [
    {
      id: "shop",
      name: "Shop lead",
      children: [
        { id: "ads", name: "Ads" },
        { id: "seo", name: "SEO" },
      ],
    },
    { id: "app", name: "App lead", children: [{ id: "release", name: "Release" }] },
  ],
};

describe("AgentNetwork with folded leads", () => {
  it("hides the agents of folded leads, counts them, and folds open", () => {
    const change = vi.fn();
    render(<AgentNetwork root={NET} layout="graph" defaultCollapsed onCollapsedChange={change} />);
    expect(screen.queryByRole("button", { name: /^Ads/ })).toBeNull();
    const open = screen.getByRole("button", { name: "Show 2 agents of Shop lead" });
    expect(open.textContent).toBe("+2");
    expect(open.getAttribute("aria-expanded")).toBe("false");
    expect(screen.getByRole("button", { name: /^Shop lead.*2 agents hidden/ })).toBeTruthy();
    fireEvent.click(open);
    expect(change).toHaveBeenLastCalledWith(["app"]);
    expect(screen.getByRole("button", { name: /^Ads/ })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Hide the agents of Shop lead" })).toBeTruthy();
  });

  it("folds leads in the list too, controlled", () => {
    render(<AgentNetwork root={NET} layout="list" collapsed={["app"]} />);
    expect(screen.queryByRole("button", { name: /^Release/ })).toBeNull();
    expect(screen.getByRole("button", { name: /^Ads/ })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Show 1 agent of App lead" })).toBeTruthy();
  });
});

describe("Tabs with a count", () => {
  it("shows the count as a badge, read with the label", () => {
    const change = vi.fn();
    render(
      <Tabs
        label="Views"
        items={[
          { value: "chat", label: "Chat" },
          { value: "approvals", label: "Approvals", count: 3, countTone: "signal" },
        ]}
        onChange={change}
      />,
    );
    const tab = screen.getByRole("tab", { name: /^Approvals, ?3$/ });
    expect(tab.querySelector(".tf-tab-count.signal")?.textContent).toBe("3");
    fireEvent.click(tab);
    expect(change).toHaveBeenCalledWith("approvals");
  });
});

/* ── 11c: chat ── */
describe("ChatList", () => {
  const groups = [
    {
      title: "Shop",
      collapsible: true,
      defaultOpen: false,
      items: [
        { id: "a", name: "Ads", approvals: 2, unread: 1, badge: <b>Lead</b> },
        { id: "b", name: "SEO" },
      ],
    },
    {
      title: "Pairs",
      items: [
        {
          id: "p",
          name: "Ads ↔ SEO",
          avatars: [{ name: "Ads" }, { name: "Mara", person: true }] as [
            { name: string },
            { name: string; person: boolean },
          ],
        },
      ],
    },
  ];
  it("folds groups, counts approvals and filters by them", () => {
    render(<ChatList groups={groups} quickFilters />);
    const fold = screen.getByRole("button", { name: /Shop/ });
    expect(fold.getAttribute("aria-expanded")).toBe("false");
    expect(screen.queryByText("Ads", { selector: "b" })).toBeNull();
    fireEvent.click(fold);
    expect(screen.getByLabelText("2 open approvals")).toBeTruthy();
    expect(screen.getByText("Lead")).toBeTruthy();
    expect(document.querySelector(".tf-chatrow-pair")?.children.length).toBe(2);
    fireEvent.click(screen.getByRole("tab", { name: /^Approvals, ?1$/ }));
    expect(screen.queryByText("SEO")).toBeNull();
    expect(screen.queryByText("Ads ↔ SEO")).toBeNull();
    expect(screen.getByText("Ads", { selector: "b" })).toBeTruthy();
  });

  it("ChatWorkspace can drop its back button and show both panes", () => {
    render(
      <ChatWorkspace list={<p>list</p>} thread={<p>thread</p>} view="both" backButton={false} />,
    );
    expect(screen.queryByRole("button", { name: "Back to chats" })).toBeNull();
    expect(document.querySelector(".tf-chatws.view-both")).toBeTruthy();
  });
});

describe("Composer", () => {
  it("keeps the text when onSend returns false or its promise rejects", async () => {
    const { rerender } = render(<Composer onSend={() => false} />);
    const field = screen.getByRole("textbox", { name: "Message" }) as HTMLTextAreaElement;
    fireEvent.change(field, { target: { value: "hello" } });
    fireEvent.click(screen.getByRole("button", { name: "Send" }));
    expect(field.value).toBe("hello");
    let fail: (e: unknown) => void = () => {};
    rerender(<Composer onSend={() => new Promise((_, rej) => (fail = rej))} />);
    fireEvent.click(screen.getByRole("button", { name: "Send" }));
    expect(field.readOnly).toBe(true);
    await act(async () => fail(new Error("offline")));
    expect(field.value).toBe("hello");
    expect(field.readOnly).toBe(false);
    rerender(<Composer onSend={() => Promise.resolve()} />);
    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: "Send" }));
    });
    expect(field.value).toBe("");
  });

  it("locks the field while dictating with lockField", () => {
    render(<Composer onDictate={() => {}} dictation={{ active: true, lockField: true }} />);
    expect((screen.getByRole("textbox") as HTMLTextAreaElement).readOnly).toBe(true);
  });

  it("lets the app record: onVoiceStart and onVoiceEnd", async () => {
    vi.useFakeTimers();
    const start = vi.fn();
    const end = vi.fn();
    render(<Composer onVoiceStart={start} onVoiceEnd={end} />);
    const mic = screen.getByRole("button", { name: "Hold to record a voice message" });
    fireEvent.pointerDown(mic, { button: 0, clientX: 0, clientY: 0 });
    await act(async () => {
      vi.advanceTimersByTime(400);
    });
    expect(start).toHaveBeenCalledTimes(1);
    fireEvent.pointerUp(mic, { button: 0 });
    expect(end).toHaveBeenCalledWith(false);
    vi.useRealTimers();
  });
});

describe("ChatMessage", () => {
  it("shows the author's role, a trace link and takes a DOM id", () => {
    render(
      <ChatMessage
        role="assistant"
        name="Atlas"
        authorRole="Lead"
        time="09:41"
        text="Done."
        traceHref="https://trace.example/run/1"
        domId="m-42"
      />,
    );
    expect(screen.getByText("Lead")).toBeTruthy();
    const link = screen.getByRole("link", { name: "Open the trace of Atlas's answer" });
    expect(link.getAttribute("href")).toBe("https://trace.example/run/1");
    expect(document.getElementById("m-42")).toBeTruthy();
  });
});

/* ── 11d: approvals ── */
describe("ApprovalCard", () => {
  it("offers B's variants, makes the text optional once one is picked, and names itself", () => {
    const decide = vi.fn();
    render(
      <ApprovalCard
        title="Send the reply"
        label="Approval needed: send the reply"
        onDecide={decide}
        options={[
          { key: "A", label: "Yes", sub: "Runs exactly this" },
          {
            key: "B",
            label: "Yes, but",
            input: "Anything else?",
            choices: ["Tomorrow 9:00", "Without the attachment"],
          },
          { key: "C", label: "No" },
          { key: "D", label: "Other", input: "What instead?" },
        ]}
      />,
    );
    expect(screen.getByRole("group", { name: "Approval needed: send the reply" })).toBeTruthy();
    expect(screen.getByText("Runs exactly this")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: /Yes, but/ }));
    fireEvent.click(screen.getByRole("radio", { name: "Without the attachment" }));
    fireEvent.click(screen.getByRole("button", { name: "B · Send" }));
    expect(decide).toHaveBeenCalledWith("B", undefined, { choice: "Without the attachment" });
  });

  it("opens the app's editor for an answer with onSelect", () => {
    const edit = vi.fn();
    const decide = vi.fn();
    render(
      <ApprovalCard
        title="Send the draft"
        onDecide={decide}
        options={[
          { key: "A", label: "Yes" },
          { key: "B", label: "Edit the draft", onSelect: edit },
          { key: "C", label: "No" },
          { key: "D", label: "Other", input: true },
        ]}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: /Edit the draft/ }));
    expect(edit).toHaveBeenCalled();
    expect(decide).not.toHaveBeenCalled();
    expect(screen.queryByRole("textbox")).toBeNull();
  });
});

describe("ApprovalInbox", () => {
  const items = [
    { id: 1, title: "Refund", project: "Shop", ageMin: 9, mobileHref: "/approvals/1" },
    { id: 2, title: "Deploy", project: "App", ageMin: 3, mobileHref: "/approvals/2" },
  ];
  it("moves with J and K from anywhere on the page", () => {
    const select = vi.fn();
    render(
      <div>
        <button type="button">elsewhere</button>
        <ApprovalInbox items={items} defaultSelected={1} onSelect={select} globalKeys />
      </div>,
    );
    fireEvent.keyDown(screen.getByRole("button", { name: "elsewhere" }), { key: "j" });
    expect(select).toHaveBeenLastCalledWith(2);
    const input = document.createElement("input");
    document.body.append(input);
    fireEvent.keyDown(input, { key: "k" });
    expect(select).toHaveBeenCalledTimes(1);
    input.remove();
  });

  it("folds the filters and links rows on phones", () => {
    narrow();
    render(<ApprovalInbox items={items} filters={["project"]} collapseFilters />);
    const toggle = screen.getByRole("button", { name: "Filter" });
    expect(screen.queryByRole("combobox")).toBeNull();
    fireEvent.click(toggle);
    expect(toggle.getAttribute("aria-expanded")).toBe("true");
    expect(screen.getAllByRole("option")[0]!.getAttribute("href")).toBe("/approvals/1");
  });
});

/* ── 11g: previews ── */
describe("approval previews", () => {
  it("name their tables and mark rows by field id", () => {
    render(
      <ChangePreview
        title="Update TXT record"
        fields={[{ id: "ttl", label: "TTL", before: "3600", after: "300" }]}
      />,
    );
    expect(screen.getByRole("table", { name: "Update TXT record" })).toBeTruthy();
    expect(document.querySelector('tr[data-field="ttl"]')).toBeTruthy();
  });

  it("MoneyPreview shows and sums net and tax, with a meta line", () => {
    render(
      <MoneyPreview
        amount={119}
        bookings={[
          { id: 1, text: "Hosting", amount: 119, net: 100, tax: 19, meta: "IT · Shop" },
          { id: 2, text: "Fee", amount: 11.9, net: 10, tax: 1.9 },
        ]}
      />,
    );
    const table = screen.getByRole("table", { name: "Bookings" });
    expect(within(table).getByRole("columnheader", { name: "Tax" })).toBeTruthy();
    const foot = table.querySelector("tfoot tr")!;
    expect(foot.textContent).toContain("€110.00");
    expect(foot.textContent).toContain("€20.90");
    expect(foot.textContent).toContain("€130.90");
    expect(screen.getByText("IT · Shop")).toBeTruthy();
  });

  it("DocumentPreview takes lines, EventPreview facts, MessagePreview a media node, CommandPreview a title", () => {
    render(
      <>
        <DocumentPreview title="Plan" lines={[{ op: "+", text: "new line" }]} />
        <EventPreview
          title="Call"
          start="2026-04-16T10:00:00Z"
          facts={[["Video", "meet.example"]]}
        />
        <MessagePreview channel="Instagram" media={{ kind: "image", node: <i data-media="" /> }} />
        <CommandPreview title="Restart web" command="systemctl restart web" server="app-1" />
      </>,
    );
    expect(screen.getByText("new line")).toBeTruthy();
    expect(screen.getByText("meet.example")).toBeTruthy();
    expect(document.querySelector("[data-media]")).toBeTruthy();
    expect(screen.getByText("Restart web")).toBeTruthy();
  });
});

/* ── 11e: time zone, files, calendar, mail ── */
function Formatted({ at }: { at: string }) {
  const { formatDate } = useFormat();
  return <span>{formatDate(at, { hour: "numeric", minute: "2-digit", hourCycle: "h23" })}</span>;
}

describe("UIProvider timeZone", () => {
  it("formats every time in the provider's zone", () => {
    render(
      <UIProvider timeZone="Europe/Berlin">
        <Formatted at="2026-04-16T08:00:00Z" />
        <EventPreview title="Call" start="2026-04-16T08:00:00Z" />
      </UIProvider>,
    );
    expect(screen.getByText("10:00")).toBeTruthy();
    expect(document.querySelector(".tf-eventpreview")?.textContent).toContain("10:00");
  });

  it("toZoned and fromZoned turn a moment into a zone's wall clock and back", () => {
    const at = new Date("2026-04-16T08:00:00Z");
    const wall = toZoned(at, "Europe/Berlin");
    expect([wall.getHours(), wall.getMinutes()]).toEqual([10, 0]);
    expect(fromZoned(wall, "Europe/Berlin").toISOString()).toBe(at.toISOString());
  });

  it("DaySeparator compares days in the zone", () => {
    render(
      <UIProvider timeZone="Pacific/Kiritimati">
        <DaySeparator date="2026-04-16T11:00:00Z" now="2026-04-16T10:30:00Z" />
      </UIProvider>,
    );
    expect(screen.getByRole("separator", { name: "Today" })).toBeTruthy();
  });

  it("EventInvite reads the day and time in the zone, with calendars and a note", () => {
    const pick = vi.fn();
    render(
      <UIProvider timeZone="Asia/Tokyo">
        <EventInvite
          title="Review"
          start="2026-04-16T23:00:00Z"
          end="2026-04-17T00:00:00Z"
          onAddToCalendar={() => {}}
          calendars={[
            { id: "work", label: "Work" },
            { id: "home", label: "Home" },
            { id: "holidays", label: "Holidays", readOnly: true },
          ]}
          onCalendarChange={pick}
          note="The time zone was guessed"
        />
      </UIProvider>,
    );
    expect(document.querySelector(".tf-invite-date b")?.textContent).toBe("17");
    expect(screen.getByText("The time zone was guessed")).toBeTruthy();
    expect(screen.getByRole("combobox", { name: "Calendar to add it to" })).toBeTruthy();
  });

  it("CalendarView lays events out in the zone and reports real moments", () => {
    const create = vi.fn();
    render(
      <UIProvider timeZone="Asia/Tokyo">
        <CalendarView
          defaultView="day"
          now="2026-04-16T00:30:00Z"
          events={[
            {
              id: "e",
              title: "Standup",
              start: "2026-04-16T00:00:00Z",
              end: "2026-04-16T00:30:00Z",
            },
          ]}
          onCreate={create}
        />
      </UIProvider>,
    );
    expect(screen.getByRole("button", { name: /Standup.*9:00/ })).toBeTruthy();
  });
});

describe("FileBrowser", () => {
  it("offers the app's ways to create in one New menu", () => {
    const doc = vi.fn();
    render(
      <FileBrowser
        items={[]}
        onCreateFolder={() => {}}
        createActions={[{ label: "New document", icon: "file", onSelect: doc }]}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "New" }));
    expect(screen.getByRole("menuitem", { name: "New folder" })).toBeTruthy();
    fireEvent.click(screen.getByRole("menuitem", { name: "New document" }));
    expect(doc).toHaveBeenCalled();
  });

  it("moves into folders loaded on demand", async () => {
    const load = vi.fn(async (parent: string | null) =>
      parent === null
        ? [{ id: "shared", name: "Shared" }]
        : [{ id: "invoices", name: "Invoices", hasChildren: false }],
    );
    const move = vi.fn();
    render(
      <FileBrowser
        items={[{ id: "f", name: "a.pdf" }]}
        onMove={move}
        loadFolders={load}
        defaultSelected={["f"]}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Move" }));
    await act(async () => {});
    fireEvent.click(screen.getByRole("button", { name: "Open Shared" }));
    await act(async () => {});
    expect(load).toHaveBeenLastCalledWith("shared");
    fireEvent.click(screen.getByRole("radio", { name: "Invoices" }));
    fireEvent.click(screen.getByRole("button", { name: "Move here" }));
    expect(move).toHaveBeenCalledWith(["f"], "invoices");
  });
});

describe("webmail slots", () => {
  it("MailThread puts the app's cards and menus at the mail", () => {
    render(
      <MailThread
        subject="Invoice"
        before={<p>Summary</p>}
        after={<p>Draft waiting</p>}
        menuItems={[{ label: "Print", onClick: () => {} }]}
        attachmentMenu={() => [{ label: "Save to drive", onClick: () => {} }]}
        messages={[
          {
            id: 1,
            from: "Ida",
            body: "Hi",
            before: <p>Invitation card</p>,
            after: <p>Approval card</p>,
            actions: <button type="button">Hand to agent</button>,
            attachments: [{ name: "invoice.pdf" }],
          },
        ]}
      />,
    );
    for (const text of ["Summary", "Draft waiting", "Invitation card", "Approval card"])
      expect(screen.getByText(text)).toBeTruthy();
    expect(screen.getByRole("button", { name: "Hand to agent" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "More actions for this conversation" })).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Actions for invoice.pdf" }));
    expect(screen.getByRole("menuitem", { name: "Save to drive" })).toBeTruthy();
  });

  it("InboxList formats dates in the zone and has a row menu and meta", () => {
    render(
      <UIProvider timeZone="Europe/Berlin">
        <InboxList
          now="2026-04-16T12:00:00Z"
          rowMenu={() => [{ label: "Print", onClick: () => {} }]}
          items={[
            {
              id: 1,
              from: "Ida",
              subject: "Hi",
              date: "2026-04-16T07:41:00Z",
              meta: <span>Draft waiting</span>,
            },
          ]}
        />
      </UIProvider>,
    );
    expect(screen.getByText("9:41 AM")).toBeTruthy();
    expect(screen.getByText("Draft waiting")).toBeTruthy();
    expect(screen.getByRole("button", { name: "More actions for Hi" })).toBeTruthy();
  });
});

/* ── 11f: settings, sign-in, error pages ── */
describe("StatusScreen, AuthCard, SettingsLayout, SecretField", () => {
  it("StatusScreen takes its words from the strings", () => {
    render(
      <UIProvider
        messages={{
          backToOverview: "Zur Übersicht",
          contactSupport: "Support",
          statusReference: (r) => `Vorgang ${r}`,
          statusTitles: { "404": "Seite nicht gefunden" },
        }}
      >
        <StatusScreen code="404" reference="abc" />
      </UIProvider>,
    );
    expect(screen.getByRole("heading", { name: "Seite nicht gefunden" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Zur Übersicht" })).toBeTruthy();
    expect(screen.getByText("Vorgang abc")).toBeTruthy();
  });

  it("AuthCard shows a brand panel beside the form", () => {
    render(<AuthCard title="Sign in" aside={<p>Only for the team</p>} />);
    expect(document.querySelector(".tf-auth-split > .tf-auth-aside")?.textContent).toBe(
      "Only for the team",
    );
  });

  it("SettingsLayout takes SettingsRow children", () => {
    render(
      <SettingsLayout>
        <SettingsRow id="name" title="Name" text="Shown to others">
          <input aria-label="Name" />
        </SettingsRow>
      </SettingsLayout>,
    );
    expect(document.querySelector(".tf-settings > .tf-settings-row#name")).toBeTruthy();
    expect(screen.getByText("Shown to others")).toBeTruthy();
  });

  it("SecretField writeOnly takes a value once and then only says stored", async () => {
    const save = vi.fn(() => Promise.resolve());
    render(<SecretField writeOnly label="API key" onSave={save} value="never-shown" />);
    const field = screen.getByLabelText("API key") as HTMLInputElement;
    expect(field.type).toBe("password");
    fireEvent.change(field, { target: { value: "sk-123" } });
    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: "Save" }));
    });
    expect(save).toHaveBeenCalledWith("sk-123");
    expect(screen.getByText("Stored")).toBeTruthy();
    expect(screen.queryByLabelText("API key")).toBeNull();
    expect(document.body.textContent).not.toContain("never-shown");
    expect(document.body.textContent).not.toContain("sk-123");
    fireEvent.click(screen.getByRole("button", { name: "Replace" }));
    expect((screen.getByLabelText("API key") as HTMLInputElement).value).toBe("");
  });
});
