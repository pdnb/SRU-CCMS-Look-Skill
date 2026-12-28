import {
  BarChartOutlined,
  CalendarOutlined,
  EditOutlined,
  FileTextOutlined,
  HomeOutlined,
  ScheduleOutlined,
  SettingOutlined,
  TagsOutlined,
  UserOutlined,
} from "@ant-design/icons";
import type { ReactNode } from "react";
import type { PermissionCode } from "@/modules/identity/permissions";

export interface NavItem {
  href: string;
  label: string;
  icon: ReactNode;
  permission?: PermissionCode;
}

export interface NavSection {
  label: string;
  items: NavItem[];
}

/** One tab of the ribbon. */
export interface NavTab {
  label: string;
  sections: NavSection[];
}

/** Sample data. Put the pages and permissions of your own system here. */
const NAVIGATION: NavTab[] = [
  {
    label: "ภาพรวม",
    sections: [
      {
        label: "ภาพรวม",
        items: [
          { href: "/", label: "หน้าแรก", icon: <HomeOutlined /> },
          {
            href: "/reports",
            label: "รายงาน",
            icon: <BarChartOutlined />,
            permission: "report.view",
          },
        ],
      },
    ],
  },
  {
    label: "งานเอกสาร",
    sections: [
      {
        label: "เอกสาร",
        items: [
          {
            href: "/documents",
            label: "เอกสารทั้งหมด",
            icon: <FileTextOutlined />,
            permission: "document.view",
          },
          {
            href: "/documents/drafts",
            label: "ฉบับร่าง",
            icon: <EditOutlined />,
            permission: "document.view",
          },
        ],
      },
      {
        label: "ตั้งค่าเอกสาร",
        items: [
          {
            href: "/categories",
            label: "หมวดหมู่",
            icon: <TagsOutlined />,
            permission: "document.manage",
          },
        ],
      },
    ],
  },
  {
    label: "ปฏิทินและการจอง",
    sections: [
      {
        label: "ปฏิทิน",
        items: [
          {
            href: "/calendar",
            label: "ปฏิทินกลาง",
            icon: <CalendarOutlined />,
            permission: "calendar.view",
          },
          {
            href: "/bookings",
            label: "จองห้องประชุม",
            icon: <ScheduleOutlined />,
            permission: "calendar.view",
          },
        ],
      },
    ],
  },
  {
    label: "ผู้ดูแลระบบ",
    sections: [
      {
        label: "ผู้ใช้",
        items: [
          { href: "/users", label: "ผู้ใช้", icon: <UserOutlined />, permission: "user.manage" },
        ],
      },
      {
        label: "ระบบ",
        items: [
          {
            href: "/settings",
            label: "ตั้งค่า",
            icon: <SettingOutlined />,
            permission: "user.manage",
          },
        ],
      },
    ],
  },
];

/** What someone with these permissions may open. */
export const visibleNavigation = (permissions: readonly PermissionCode[]): NavTab[] =>
  NAVIGATION.map(({ label, sections }) => ({
    label,
    sections: sections
      .map((section) => ({
        ...section,
        items: section.items.filter(
          ({ permission }) => !permission || permissions.includes(permission),
        ),
      }))
      .filter(({ items }) => items.length > 0),
  })).filter(({ sections }) => sections.length > 0);

const itemsOf = ({ sections }: NavTab) => sections.flatMap(({ items }) => items);

/** A page inside, such as one asset, still belongs to its list: the longest address counts. */
export const currentHref = (pathname: string): string | undefined =>
  NAVIGATION.flatMap(itemsOf)
    .map(({ href }) => href)
    .filter((href) => pathname === href || (href !== "/" && pathname.startsWith(`${href}/`)))
    .sort((a, b) => b.length - a.length)[0];

/** The label of the tab that holds a page of the menu. */
export const tabOf = (href: string | undefined): string | undefined =>
  NAVIGATION.find((tab) => itemsOf(tab).some((item) => item.href === href))?.label;
