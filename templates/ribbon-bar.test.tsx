// @vitest-environment jsdom
import "@testing-library/jest-dom/vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { RibbonBar } from "@/components/layout/RibbonBar";
import { visibleNavigation } from "@/config/navigation";
import { PERMISSION_CODES } from "@/modules/identity/permissions";

const route = vi.hoisted(() => ({ pathname: "/" }));
vi.mock("next/navigation", () => ({ usePathname: () => route.pathname }));

const tabs = visibleNavigation(PERMISSION_CODES);
/** A focused tab also holds Ant Design's own announcement, which CSS hides. */
const tab = (name: string) => screen.getByRole("tab", { name: new RegExp(`${name}$`) });
const link = (name: string) => screen.queryByRole("link", { name });

beforeEach(() => {
  route.pathname = "/assets/123";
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
    expect(tab("โครงสร้างพื้นฐาน")).toHaveAttribute("aria-selected", "true");
    expect(link("สินทรัพย์ไอที")).toHaveAttribute("aria-current", "page");
    expect(link("สถานที่")).not.toHaveAttribute("aria-current");
  });

  it("falls back to the first tab on a page outside the menu", () => {
    route.pathname = "/profile";
    render(<RibbonBar tabs={tabs} />);
    expect(tab("ภาพรวม")).toHaveAttribute("aria-selected", "true");
  });

  it("switches panels without navigating, and returns to the page's tab afterwards", () => {
    const view = render(<RibbonBar tabs={tabs} />);
    fireEvent.click(tab("ผู้ดูแลระบบ"));
    expect(link("บันทึกการใช้งาน")).toHaveAttribute("href", "/audit-logs");
    expect(link("สินทรัพย์ไอที")).toBeNull();

    route.pathname = "/network/vlans";
    view.rerender(<RibbonBar tabs={tabs} />);
    expect(tab("เครือข่าย")).toHaveAttribute("aria-selected", "true");
  });

  it("moves between tabs with the arrow, Home and End keys", () => {
    render(<RibbonBar tabs={tabs} />);
    fireEvent.keyDown(tab("โครงสร้างพื้นฐาน"), { key: "ArrowRight" });
    expect(tab("เครือข่าย")).toHaveFocus();
    fireEvent.keyDown(tab("เครือข่าย"), { key: "End" });
    expect(tab("ผู้ดูแลระบบ")).toHaveFocus();
    fireEvent.keyDown(tab("ผู้ดูแลระบบ"), { key: "ArrowRight" });
    expect(tab("ภาพรวม")).toHaveFocus();
  });

  it("collapses, remembers it, and peeks a panel until Escape or a click elsewhere", () => {
    const view = render(<RibbonBar tabs={tabs} />);
    fireEvent.click(screen.getByRole("button", { name: "ย่อริบบอน" }));
    expect(link("สถานที่")).toBeNull();
    view.unmount();

    render(<RibbonBar tabs={tabs} />);
    expect(link("สถานที่")).toBeNull();
    fireEvent.click(tab("โครงสร้างพื้นฐาน"));
    expect(link("สถานที่")).not.toBeNull();
    fireEvent.keyDown(document, { key: "Escape" });
    expect(link("สถานที่")).toBeNull();

    fireEvent.click(tab("โครงสร้างพื้นฐาน"));
    fireEvent.pointerDown(document.body);
    expect(link("สถานที่")).toBeNull();

    fireEvent.click(screen.getByRole("button", { name: "แสดงริบบอน" }));
    expect(link("สถานที่")).not.toBeNull();
  });
});

describe("visibleNavigation", () => {
  it("leaves out pages, sections and tabs the person may not open", () => {
    const visible = visibleNavigation(["domain.view"]);
    expect(visible.map(({ label }) => label)).toEqual(["ภาพรวม", "แอปพลิเคชัน"]);
    expect(visible[1]?.sections.map(({ label }) => label)).toEqual(["โดเมนและใบรับรอง"]);
    expect(visible[1]?.sections[0]?.items.map(({ href }) => href)).toEqual([
      "/domains",
      "/certificates",
    ]);
  });
});
