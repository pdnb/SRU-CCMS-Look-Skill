"use client";

import { LogoutOutlined, MenuOutlined, UserOutlined } from "@ant-design/icons";
import { Avatar, Button, Drawer, Dropdown } from "antd";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { type ReactNode, useMemo, useState } from "react";
import { appConfig } from "@/config/app";
import { currentHref, type NavTab, visibleNavigation } from "@/config/navigation";
import { callApi } from "@/lib/http/client-api";
import type { PermissionCode } from "@/modules/identity/permissions";
import { NotificationBell } from "@/modules/notifications/components/NotificationBell";
import { AppLogo } from "./AppLogo";
import { RibbonBar } from "./RibbonBar";

/** Notifications are about these things, so nobody else gets any. */
const NOTIFIED: ReadonlySet<PermissionCode> = new Set([
  ...(["incident.view", "operation.view", "backup.view", "domain.view", "asset.view"] as const),
  ...(["maintenance.view", "change.view", "capacity.view", "cost.view", "network.view"] as const),
]);

/** The menu of small screens, where the ribbon does not fit. */
function DrawerMenu({ tabs, onNavigate }: { tabs: NavTab[]; onNavigate: () => void }) {
  const current = currentHref(usePathname());
  return (
    <nav aria-label="เมนูหลัก" className="flex flex-col gap-4 px-2 py-4">
      {tabs
        .flatMap(({ sections }) => sections)
        .map(({ label, items }) => (
          <div key={label}>
            <div className="px-3 pb-1 text-sm text-neutral-600">{label}</div>
            <ul>
              {items.map(({ href, label: text, icon }) => (
                <li key={href}>
                  <Link
                    href={href}
                    onClick={onNavigate}
                    {...(href === current && { "aria-current": "page" as const })}
                    className="hover:bg-primary-soft aria-[current=page]:bg-primary-soft aria-[current=page]:text-primary flex items-center gap-3 rounded-md px-3 py-2 text-black/88 aria-[current=page]:font-medium"
                  >
                    <span aria-hidden>{icon}</span>
                    {text}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
    </nav>
  );
}

interface AppShellProps {
  user: { displayName: string; roles: string[] };
  permissions: PermissionCode[];
  children: ReactNode;
}

export function AppShell({ user, permissions, children }: AppShellProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const tabs = useMemo(() => visibleNavigation(permissions), [permissions]);

  async function signOut() {
    // Even if the request fails, the login page is the right place to be.
    await callApi("POST", "/api/auth/logout").catch(() => undefined);
    // A full load, so that nothing of this user stays in the browser's memory.
    // eslint-disable-next-line @next/next/no-location-assign-relative-destination
    window.location.assign("/login");
  }

  return (
    <div className="flex min-h-dvh flex-col">
      {/* Title bar and ribbon stay on screen together. */}
      <div className="sticky top-0 z-10">
        <header className="bg-primary flex h-13 items-center justify-between gap-3 px-2 text-white sm:px-4 [&_:focus-visible]:outline-white">
          <div className="flex min-w-0 items-center gap-2">
            <Button
              type="text"
              icon={<MenuOutlined />}
              aria-label="เปิดเมนู"
              className="text-white! hover:bg-white/15! lg:hidden!"
              onClick={() => setMenuOpen(true)}
            />
            <Link href="/" className="hidden shrink-0 px-2 lg:block">
              <AppLogo onPrimary />
            </Link>
            <div className="flex min-w-0 flex-col leading-tight lg:border-s lg:border-white/35 lg:ps-4">
              <span className="truncate font-semibold">{appConfig.organization}</span>
              <span className="hidden truncate text-xs text-white/85 lg:block">
                {appConfig.nameTh}
              </span>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-1 sm:gap-3">
            {permissions.some((permission) => NOTIFIED.has(permission)) && <NotificationBell />}
            <Dropdown
              trigger={["click"]}
              placement="bottomRight"
              menu={{
                items: [
                  {
                    key: "identity",
                    type: "group",
                    label: (
                      <span className="flex max-w-60 flex-col py-1 leading-snug">
                        <span className="font-semibold text-black/88">{user.displayName}</span>
                        <span className="text-xs">{user.roles.join(" · ")}</span>
                      </span>
                    ),
                  },
                  { type: "divider" },
                  {
                    key: "profile",
                    icon: <UserOutlined />,
                    label: <Link href="/profile">ข้อมูลส่วนตัว</Link>,
                  },
                  {
                    key: "logout",
                    icon: <LogoutOutlined />,
                    label: "ออกจากระบบ",
                    onClick: () => void signOut(),
                  },
                ],
              }}
            >
              <Button type="text" className="h-auto! px-2! py-1! text-white! hover:bg-white/15!">
                <Avatar size="small" icon={<UserOutlined />} aria-hidden />
                {/* Still the name of the button where there is no room to show it. */}
                <span className="flex flex-col items-start leading-tight max-lg:sr-only">
                  <span className="max-w-56 truncate text-[13px] font-semibold">
                    {user.displayName}
                  </span>
                  <span className="max-w-56 truncate text-[11px] text-white/85">
                    {user.roles.join(" · ") || "ยังไม่มีบทบาท"}
                  </span>
                </span>
              </Button>
            </Dropdown>
          </div>
        </header>
        <div className="hidden lg:block">
          <RibbonBar tabs={tabs} />
        </div>
      </div>

      <Drawer
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        placement="left"
        size={280}
        closable={false}
        styles={{ body: { padding: 0 } }}
        aria-label="เมนูหลัก"
      >
        <div className="bg-primary px-4 py-2">
          <AppLogo onPrimary />
        </div>
        <DrawerMenu tabs={tabs} onNavigate={() => setMenuOpen(false)} />
      </Drawer>

      <main className="w-full min-w-0 flex-1 px-3 pt-4 pb-8 sm:px-4 lg:px-6 lg:pt-5">
        {children}
      </main>
      <footer className="px-6 pb-5 text-center text-xs text-neutral-600">
        {appConfig.name} · {appConfig.organization}
      </footer>
    </div>
  );
}
