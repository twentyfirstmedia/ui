// @vitest-environment jsdom
import * as React from "react";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { UIProvider } from "../provider.js";
import {
  ContentCalendar,
  PostCard,
  PostPreview,
  ReelPlayer,
  captionLength,
  weekStartOf,
} from "./index.js";
import type { ContentEntry, CreatorPost } from "./types.js";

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
});
afterEach(cleanup);

const POST: CreatorPost = {
  id: "p1",
  format: "reel",
  status: "scheduled",
  caption: "Golden hour on the pier.",
  scheduledAt: "2026-04-14T10:30:00Z",
  ad: true,
  channel: { label: "Social" },
};

describe("captionLength", () => {
  it("counts an emoji as one character", () => {
    expect(captionLength("hi 👋🏽")).toBe(4);
  });
});

describe("PostCard", () => {
  it("shows format, status, schedule, disclosure and the counter", () => {
    render(<PostCard post={POST} maxCaption={30} />);
    const card = screen.getByRole("article", { name: "Reel, Scheduled" });
    expect(within(card).getByText("Scheduled")).toBeTruthy();
    expect(within(card).getByText("Paid partnership")).toBeTruthy();
    expect(within(card).getByText(/^Scheduled for /)).toBeTruthy();
    expect(within(card).getByLabelText("24 of 30 characters").textContent).toBe("24/30");
  });

  it("marks a caption that is too long", () => {
    const { container } = render(
      <PostCard post={{ ...POST, caption: "x".repeat(12) }} maxCaption={10} />,
    );
    expect(container.querySelector(".tf-postcard-count.over")).toBeTruthy();
  });

  it("is a link and can be selected", () => {
    const change = vi.fn();
    render(<PostCard post={POST} href="/posts/p1" selectable onSelectedChange={change} />);
    expect(screen.getByRole("link", { name: "Reel, Scheduled" }).getAttribute("href")).toBe(
      "/posts/p1",
    );
    fireEvent.click(screen.getByRole("checkbox", { name: "Select post" }));
    expect(change).toHaveBeenCalledWith(true);
  });

  it("hides the caption counter with showCaptionCount={false}", () => {
    const { container, rerender } = render(<PostCard post={POST} />);
    expect(container.querySelector(".tf-postcard-count")).toBeTruthy();
    rerender(<PostCard post={POST} showCaptionCount={false} />);
    expect(container.querySelector(".tf-postcard-count")).toBeNull();
  });

  it("opens from anywhere on the card with one stretched button, actions stay apart", () => {
    const open = vi.fn();
    const edit = vi.fn();
    const { container } = render(
      <PostCard
        post={POST}
        onOpen={open}
        selectable
        actions={
          <button type="button" onClick={edit}>
            Edit
          </button>
        }
      />,
    );
    const card = container.querySelector(".tf-postcard")!;
    expect(card.classList.contains("clickable")).toBe(true);
    const opener = screen.getByRole("button", { name: "Reel, Scheduled" });
    // the opener is a direct child of the card, not wrapped around the media or other buttons
    expect(opener.parentElement).toBe(card);
    expect(opener.children).toHaveLength(0);
    expect(card.querySelectorAll("button button")).toHaveLength(0);
    fireEvent.click(opener);
    expect(open).toHaveBeenCalledOnce();
    fireEvent.click(screen.getByRole("button", { name: "Edit" }));
    expect(edit).toHaveBeenCalledOnce();
    expect(open).toHaveBeenCalledOnce();
  });

  it("is not clickable without onOpen or href", () => {
    const { container } = render(<PostCard post={POST} />);
    expect(container.querySelector(".tf-postcard-open")).toBeNull();
    expect(container.querySelector(".tf-postcard.clickable")).toBeNull();
  });

  it("shows why publishing failed", () => {
    render(<PostCard post={{ ...POST, status: "failed", error: "Token expired" }} />);
    expect(screen.getByRole("alert").textContent).toBe("Token expired");
  });
});

describe("PostPreview", () => {
  const account = { name: "lena.travels", verified: true };
  it("folds a long caption behind more", () => {
    render(
      <PostPreview
        post={{ id: "a", caption: "word ".repeat(40).trim() }}
        account={account}
        captionPreview={20}
      />,
    );
    const more = screen.getByRole("button", { name: "more" });
    expect(more.getAttribute("aria-expanded")).toBe("false");
    fireEvent.click(more);
    expect(screen.getByRole("button", { name: "less" }).getAttribute("aria-expanded")).toBe("true");
    expect(screen.getByRole("img", { name: "Verified" })).toBeTruthy();
  });

  it("shows the profile grid with this post first", () => {
    const { container } = render(
      <PostPreview
        post={{ id: "new", format: "feed" }}
        account={account}
        posts={[{ id: "old1" }, { id: "old2" }, { id: "new" }]}
        defaultView="grid"
      />,
    );
    expect(screen.getByRole("group", { name: "Profile grid of lena.travels" })).toBeTruthy();
    const cells = container.querySelectorAll(".tf-postpv-cell");
    expect(cells).toHaveLength(3);
    expect(cells[0]!.getAttribute("aria-current")).toBe("true");
    expect(cells[0]!.textContent).toContain("This post");
  });
});

describe("ContentCalendar", () => {
  const entries: ContentEntry[] = [
    { id: "e1", date: new Date(2026, 3, 14, 9, 30), title: "Pier", status: "scheduled" },
    { id: "e2", date: new Date(2026, 3, 14, 12, 0), title: "Lunch", status: "draft" },
    { id: "e3", date: new Date(2026, 3, 14, 18, 0), title: "Sunset", status: "live" },
  ];

  it("shows thumbnails per day with +n, and + on empty days", () => {
    const create = vi.fn();
    render(
      <ContentCalendar
        entries={entries}
        defaultMonth={new Date(2026, 3, 1)}
        now={new Date(2026, 3, 10)}
        weekStartsOn={1}
        onCreate={create}
        view="month"
      />,
    );
    expect(screen.getByRole("heading", { name: "April 2026" })).toBeTruthy();
    const day = screen
      .getByText("Tuesday, April 14, 3 posts")
      .closest<HTMLElement>("[role=gridcell]")!;
    expect(within(day).getAllByRole("button", { pressed: false })).toHaveLength(2);
    expect(within(day).getByRole("button", { name: "1 more post" })).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "New post on Wednesday, April 15" }));
    expect(create.mock.calls[0]![0].getDate()).toBe(15);
  });

  it("moves an entry by keyboard and keeps its time of day", () => {
    const move = vi.fn();
    render(
      <ContentCalendar
        entries={entries}
        defaultMonth={new Date(2026, 3, 1)}
        now={new Date(2026, 3, 10)}
        onMove={move}
        view="month"
      />,
    );
    const thumb = screen.getByRole("button", { name: "Pier, 9:30 AM, Scheduled" });
    fireEvent.keyDown(thumb, { key: " " });
    fireEvent.keyDown(thumb, { key: "ArrowRight" });
    fireEvent.keyDown(thumb, { key: "ArrowDown" });
    fireEvent.keyDown(thumb, { key: "Enter" });
    const [id, to] = move.mock.calls[0]!;
    expect(id).toBe("e1");
    expect([to.getMonth(), to.getDate(), to.getHours(), to.getMinutes()]).toEqual([3, 22, 9, 30]);
  });

  it("selects on click and lists days in the agenda", () => {
    const select = vi.fn();
    render(
      <ContentCalendar
        entries={entries}
        defaultMonth={new Date(2026, 3, 1)}
        now={new Date(2026, 3, 10)}
        onSelect={select}
        view="agenda"
      />,
    );
    expect(screen.getByRole("heading", { name: "Tuesday, April 14" })).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Lunch, 12:00 PM, Draft" }));
    expect(select).toHaveBeenCalledWith("e2");
  });

  it("knows the first day of the week per locale", () => {
    expect(weekStartOf("de-DE")).toBe(1);
  });
});

describe("ReelPlayer", () => {
  it("shows the generation state without a video", () => {
    render(<ReelPlayer title="Pier walk" state="generating" duration={15} />);
    expect(screen.getByRole("article", { name: "Pier walk" }).getAttribute("aria-busy")).toBe(
      "true",
    );
    expect(screen.getByText("0:15 long")).toBeTruthy();
  });

  it("plays muted and toggles sound", () => {
    const muted = vi.fn();
    render(<ReelPlayer title="Pier walk" src="/reel.mp4" duration={15} onMutedChange={muted} />);
    expect(screen.getAllByRole("button", { name: "Play" }).length).toBeGreaterThan(0);
    expect(screen.getByRole("slider", { name: "Seek" })).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Unmute" }));
    expect(muted).toHaveBeenCalledWith(false);
  });
});

describe("German", () => {
  it("leaves no English when messages are set", () => {
    const { container } = render(
      <UIProvider
        scope="subtree"
        locale="de-DE"
        messages={{
          postReel: "Reel",
          postScheduled: "Geplant",
          postAd: "Bezahlte Partnerschaft",
          postScheduledFor: (w) => `Geplant für ${w}`,
          postCaptionCount: (n, m) => `${n} von ${m} Zeichen`,
          ccalPrevMonth: "Vorheriger Monat",
          ccalNextMonth: "Nächster Monat",
          ccalToday: "Heute",
          ccalPostsCount: (n) => `${n} Beiträge`,
          ccalMore: (n) => `${n} weitere`,
          ccalMoveHint: "Leertaste zum Aufnehmen",
          postDraft: "Entwurf",
          postLive: "Live",
          reelQueued: "In der Warteschlange",
          reelDuration: (d) => `${d} lang`,
        }}
      >
        <PostCard post={POST} />
        <ContentCalendar
          entries={entries2}
          defaultMonth={new Date(2026, 3, 1)}
          now={new Date(2026, 3, 10)}
          onMove={() => {}}
          view="month"
        />
        <ReelPlayer title="Steg" duration={15} />
      </UIProvider>,
    );
    expect(screen.getByText("Bezahlte Partnerschaft")).toBeTruthy();
    expect(screen.getByText(/^Geplant für /)).toBeTruthy();
    expect(screen.getByRole("heading", { name: "April 2026" })).toBeTruthy();
    expect(screen.getByText("Dienstag, 14. April, 3 Beiträge")).toBeTruthy();
    expect(screen.getByText("0:15 lang")).toBeTruthy();
    const text = container.textContent || "";
    for (const en of ["Paid partnership", "Scheduled for", "Today", "Queued", "more post"])
      expect(text).not.toContain(en);
  });
});

const entries2: ContentEntry[] = [
  { id: "e1", date: new Date(2026, 3, 14, 9, 30), status: "scheduled" },
  { id: "e2", date: new Date(2026, 3, 14, 12, 0), status: "draft" },
  { id: "e3", date: new Date(2026, 3, 14, 18, 0), status: "live" },
];
