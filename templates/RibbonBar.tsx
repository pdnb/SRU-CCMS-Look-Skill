"use client";

import { DownOutlined, UpOutlined } from "@ant-design/icons";
import { Button, ConfigProvider, Tabs, type ThemeConfig, Tooltip } from "antd";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  type KeyboardEvent,
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { currentHref, type NavTab, tabOf } from "@/config/navigation";
import styles from "./RibbonBar.module.css";

const STORAGE_KEY = "sru-im.ribbon.collapsed";
const CHANGE_EVENT = "sru-im:ribbon";

/** Kept in memory too, so the ribbon still collapses when storage is blocked. */
let memoryCollapsed = false;

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
}

function readCollapsed() {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === "1";
  } catch {
    return memoryCollapsed;
  }
}

function writeCollapsed(value: boolean) {
  memoryCollapsed = value;
  try {
    window.localStorage.setItem(STORAGE_KEY, value ? "1" : "0");
  } catch {
    // Storage is blocked: the choice lasts until the page is reloaded.
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

function tabTarget(key: string, index: number, count: number): number | null {
  switch (key) {
    case "ArrowLeft":
      return (index - 1 + count) % count;
    case "ArrowRight":
      return (index + 1) % count;
    case "Home":
      return 0;
    case "End":
      return count - 1;
    default:
      return null;
  }
}

/** The strip sits on the primary color, and the selected tab joins the panel below it. */
const STRIP_THEME: ThemeConfig = {
  components: {
    Tabs: {
      cardBg: "transparent",
      cardPadding: "6px 14px",
      cardGutter: 2,
      horizontalMargin: "0",
      colorBorderSecondary: "transparent",
      itemColor: "#ffffff",
      itemHoverColor: "#ffffff",
      itemActiveColor: "#0958d9",
      itemSelectedColor: "#0958d9",
      colorBgContainer: "#f8fafc",
    },
  },
};

/**
 * Office-style main menu: one tab per part of the system and one large button per page.
 * `tabs` must already be filtered by permission. Tabs only switch the panel;
 * the buttons navigate.
 */
export function RibbonBar({ tabs }: { tabs: NavTab[] }) {
  const pathname = usePathname();
  const id = useId();
  const rootRef = useRef<HTMLElement>(null);
  const collapsed = useSyncExternalStore(subscribe, readCollapsed, () => false);

  const activeHref = currentHref(pathname);
  const pageTab = tabOf(activeHref);

  // What the user picked since arriving on this page; navigating discards it.
  const [view, setView] = useState({ pathname, tab: pageTab, peek: false });
  if (view.pathname !== pathname) setView({ pathname, tab: pageTab, peek: false });

  const selected = tabs.find(({ label }) => label === view.tab) ?? tabs[0];
  const selectedKey = selected?.label;
  const peeking = collapsed && view.peek;
  const panelOpen = !collapsed || peeking;

  const closePeek = () => setView((current) => ({ ...current, peek: false }));
  const selectTab = (tab: string) => setView((current) => ({ ...current, tab, peek: true }));
  const toggleCollapsed = () => {
    closePeek();
    writeCollapsed(!collapsed);
  };

  const tabElement = (key: string) => document.getElementById(`${id}-tab-${key}`);

  // Arrows select as they move, which Ant Design leaves to a second key press.
  const onTabKeyDown = (event: KeyboardEvent) => {
    const index = tabs.findIndex(({ label }) => event.target === tabElement(label));
    const target = index < 0 ? null : tabTarget(event.key, index, tabs.length);
    const next = target === null ? undefined : tabs[target];
    if (!next) return;
    event.preventDefault();
    event.stopPropagation();
    selectTab(next.label);
    tabElement(next.label)?.focus();
  };

  useEffect(() => {
    if (!peeking) return;
    const close = () => setView((current) => ({ ...current, peek: false }));
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key !== "Escape") return;
      // Focus inside the vanishing panel would otherwise drop to the page.
      if (selectedKey && rootRef.current?.contains(document.activeElement)) {
        document.getElementById(`${id}-tab-${selectedKey}`)?.focus();
      }
      close();
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) close();
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [id, peeking, selectedKey]);

  if (!selected) return null;

  const toggleLabel = collapsed ? "แสดงริบบอน" : "ย่อริบบอน";
  const panel = selected.sections.map((section, index) => {
    const captionId = `${id}-section-${index}`;
    return (
      <div key={section.label} className={styles.section} role="group" aria-labelledby={captionId}>
        <ul className={styles.buttons}>
          {section.items.map(({ href, label, icon }) => (
            <li key={href}>
              <Link
                href={href}
                className={styles.button}
                onNavigate={closePeek}
                {...(href === activeHref && { "aria-current": "page" as const })}
              >
                <span className={styles.icon} aria-hidden>
                  {icon}
                </span>
                {label}
              </Link>
            </li>
          ))}
        </ul>
        <span id={captionId} className={styles.caption}>
          {section.label}
        </span>
      </div>
    );
  });

  return (
    <nav
      ref={rootRef}
      className={styles.ribbon}
      aria-label="เมนูหลัก"
      onKeyDownCapture={onTabKeyDown}
      onDoubleClick={(event) => {
        if ((event.target as Element).closest('[role="tab"]')) toggleCollapsed();
      }}
    >
      <ConfigProvider theme={STRIP_THEME}>
        <Tabs
          id={id}
          type="card"
          animated={false}
          destroyOnHidden
          activeKey={selected.label}
          onTabClick={selectTab}
          classNames={{
            header: `${styles.strip} ${panelOpen ? "" : styles.closed}`,
            body: peeking ? `${styles.overlay}` : "",
          }}
          styles={{ body: panelOpen ? {} : { display: "none" } }}
          items={tabs.map(({ label }) => ({
            key: label,
            label,
            children:
              panelOpen && label === selected.label ? (
                <div className={styles.panel}>{panel}</div>
              ) : null,
          }))}
        />
      </ConfigProvider>
      {/* Not `tabBarExtraContent`: that puts a button inside the tab list. */}
      <Tooltip title={toggleLabel}>
        <Button
          type="text"
          size="small"
          className={`${styles.toggle}`}
          aria-expanded={!collapsed}
          aria-label={toggleLabel}
          icon={collapsed ? <DownOutlined /> : <UpOutlined />}
          onClick={toggleCollapsed}
        />
      </Tooltip>
    </nav>
  );
}
