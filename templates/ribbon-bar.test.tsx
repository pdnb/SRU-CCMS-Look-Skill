// @vitest-environment jsdom
import "@testing-library/jest-dom/vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { RibbonBar } from "@/components/layout/RibbonBar";
import { visibleNavigation } from "@/config/navigation";

const route = vi.hoisted(() => ({ pathname: "/" }));
vi.mock("next/navigation", () => ({ usePathname: () => route.pathname }));

const tabs = visibleNavigation([
  "report.view",
  "document.view",
  "document.manage",
  "calendar.view",
  "user.manage",
]);
/** A focused tab also holds Ant Design's own announcement, which CSS hides. */
const tab = (name: string) => screen.getByRole("tab", { name: new RegExp(`${name}$`) });
const link = (name: string) => screen.queryByRole("link", { name });

beforeEach(() => {
  route.pathname = "/documents/123";
  window.localStorage.clear();
  vi.stubGlobal(
    "ResizeObserver",
    class {
      observe() {}
      unobserve() {}
      disconnect() {}
    },
  );
});
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe("RibbonBar", () => {
  it("opens the tab of the current page and marks that page", () => {
    render(<RibbonBar tabs={tabs} />);
    expect(tab("งานเอกสาร")).toHaveAttribute("aria-selected", "true");
    expect(link("เอกสารทั้งหมด")).toHaveAttribute("aria-current", "page");
    expect(link("หมวดหมู่")).not.toHaveAttribute("aria-current");
  });

  it("falls back to the first tab on a page outside the menu", () => {
    route.pathname = "/profile";
    render(<RibbonBar tabs={tabs} />);
    expect(tab("ภาพรวม")).toHaveAttribute("aria-selected", "true");
  });

  it("switches panels without navigating, and returns to the page's tab afterwards", () => {
    const view = render(<RibbonBar tabs={tabs} />);
    fireEvent.click(tab("ผู้ดูแลระบบ"));
    expect(link("ตั้งค่า")).toHaveAttribute("href", "/settings");
    expect(link("เอกสารทั้งหมด")).toBeNull();

    route.pathname = "/bookings";
    view.rerender(<RibbonBar tabs={tabs} />);
    expect(tab("ปฏิทินและการจอง")).toHaveAttribute("aria-selected", "true");
  });

  it("moves between tabs with the arrow, Home and End keys", () => {
    render(<RibbonBar tabs={tabs} />);
    fireEvent.keyDown(tab("งานเอกสาร"), { key: "ArrowRight" });
    expect(tab("ปฏิทินและการจอง")).toHaveFocus();
    fireEvent.keyDown(tab("ปฏิทินและการจอง"), { key: "End" });
    expect(tab("ผู้ดูแลระบบ")).toHaveFocus();
    fireEvent.keyDown(tab("ผู้ดูแลระบบ"), { key: "ArrowRight" });
    expect(tab("ภาพรวม")).toHaveFocus();
  });

  it("collapses, remembers it, and peeks a panel until Escape or a click elsewhere", () => {
    const view = render(<RibbonBar tabs={tabs} />);
    fireEvent.click(screen.getByRole("button", { name: "ย่อริบบอน" }));
    expect(link("หมวดหมู่")).toBeNull();
    view.unmount();

    render(<RibbonBar tabs={tabs} />);
    expect(link("หมวดหมู่")).toBeNull();
    fireEvent.click(tab("งานเอกสาร"));
    expect(link("หมวดหมู่")).not.toBeNull();
    fireEvent.keyDown(document, { key: "Escape" });
    expect(link("หมวดหมู่")).toBeNull();

    fireEvent.click(tab("งานเอกสาร"));
    fireEvent.pointerDown(document.body);
    expect(link("หมวดหมู่")).toBeNull();

    fireEvent.click(screen.getByRole("button", { name: "แสดงริบบอน" }));
    expect(link("หมวดหมู่")).not.toBeNull();
  });
});

describe("visibleNavigation", () => {
  it("leaves out pages, sections and tabs the person may not open", () => {
    const visible = visibleNavigation(["document.view"]);
    expect(visible.map(({ label }) => label)).toEqual(["ภาพรวม", "งานเอกสาร"]);
    expect(visible[1]?.sections.map(({ label }) => label)).toEqual(["เอกสาร"]);
    expect(visible[1]?.sections[0]?.items.map(({ href }) => href)).toEqual([
      "/documents",
      "/documents/drafts",
    ]);
  });
});
