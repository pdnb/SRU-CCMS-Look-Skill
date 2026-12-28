import {
  AlertOutlined,
  ApartmentOutlined,
  ApiOutlined,
  AppstoreOutlined,
  AreaChartOutlined,
  AuditOutlined,
  BankOutlined,
  BarChartOutlined,
  BarsOutlined,
  BellOutlined,
  BlockOutlined,
  CalendarOutlined,
  CheckSquareOutlined,
  ClockCircleOutlined,
  CloudServerOutlined,
  CloudUploadOutlined,
  ClusterOutlined,
  CodeOutlined,
  CompassOutlined,
  ConsoleSqlOutlined,
  ControlOutlined,
  DashboardOutlined,
  DatabaseOutlined,
  DeploymentUnitOutlined,
  DesktopOutlined,
  FileProtectOutlined,
  FileTextOutlined,
  FireOutlined,
  FundOutlined,
  GlobalOutlined,
  HddOutlined,
  HeartOutlined,
  HistoryOutlined,
  IdcardOutlined,
  KeyOutlined,
  LineChartOutlined,
  LinkOutlined,
  LockOutlined,
  NodeIndexOutlined,
  NumberOutlined,
  PartitionOutlined,
  PieChartOutlined,
  ProductOutlined,
  ProfileOutlined,
  RadarChartOutlined,
  RiseOutlined,
  SafetyCertificateOutlined,
  SafetyOutlined,
  ScheduleOutlined,
  SendOutlined,
  SettingOutlined,
  SnippetsOutlined,
  SolutionOutlined,
  SwapOutlined,
  TagsOutlined,
  TeamOutlined,
  ThunderboltOutlined,
  ToolOutlined,
  UserOutlined,
  WalletOutlined,
  WarningOutlined,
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

const NAVIGATION: NavTab[] = [
  {
    label: "ภาพรวม",
    sections: [
      {
        label: "ภาพรวม",
        items: [
          { href: "/", label: "หน้าแรก", icon: <DashboardOutlined /> },
          {
            href: "/dashboard",
            label: "ภาพรวมผู้บริหาร",
            icon: <LineChartOutlined />,
            permission: "report.view",
          },
          {
            href: "/reports",
            label: "รายงาน",
            icon: <SnippetsOutlined />,
            permission: "report.view",
          },
        ],
      },
    ],
  },
  {
    label: "โครงสร้างพื้นฐาน",
    sections: [
      {
        label: "โครงสร้างพื้นฐาน",
        items: [
          { href: "/assets", label: "สินทรัพย์ไอที", icon: <HddOutlined />, permission: "asset.view" },
          { href: "/locations", label: "สถานที่", icon: <BankOutlined />, permission: "asset.view" },
          { href: "/racks", label: "ผังตู้แร็ก", icon: <DatabaseOutlined />, permission: "asset.view" },
          {
            href: "/asset-types",
            label: "ประเภทสินทรัพย์",
            icon: <AppstoreOutlined />,
            permission: "asset.view",
          },
          {
            href: "/operating-systems",
            label: "ระบบปฏิบัติการ",
            icon: <CodeOutlined />,
            permission: "asset.view",
          },
        ],
      },
    ],
  },
  {
    label: "เครือข่าย",
    sections: [
      {
        label: "เครือข่าย",
        items: (
          [
            ["/network/topology", "แผนผังเครือข่าย", <DeploymentUnitOutlined key="topology" />],
            ["/network/devices", "อุปกรณ์เครือข่าย", <PartitionOutlined key="devices" />],
            ["/network/interfaces", "อินเทอร์เฟซ", <ApiOutlined key="interfaces" />],
            ["/network/links", "สายเชื่อมต่อ", <LinkOutlined key="links" />],
            ["/network/vlans", "VLAN", <ClusterOutlined key="vlans" />],
            ["/network/subnets", "ซับเน็ตและ IP", <NumberOutlined key="subnets" />],
            ["/network/dns", "DNS", <GlobalOutlined key="dns" />],
            ["/network/conflicts", "ข้อขัดแย้ง", <WarningOutlined key="conflicts" />],
          ] as const
        ).map(([href, label, icon]) => ({ href, label, icon, permission: "network.view" })),
      },
    ],
  },
  {
    label: "แอปพลิเคชัน",
    sections: [
      {
        label: "แอปพลิเคชัน",
        items: (
          [
            ["/applications", "แอปพลิเคชัน", <ProductOutlined key="applications" />],
            ["/databases", "ฐานข้อมูล", <ConsoleSqlOutlined key="databases" />],
            ["/applications/map", "แผนผังการพึ่งพา", <NodeIndexOutlined key="map" />],
            ["/applications/domains", "โดเมน", <CompassOutlined key="domains" />],
            ["/applications/categories", "หมวดหมู่", <TagsOutlined key="categories" />],
          ] as const
        ).map(([href, label, icon]) => ({ href, label, icon, permission: "application.view" })),
      },
      {
        label: "โดเมนและใบรับรอง",
        items: (
          [
            ["/domains", "ทะเบียนโดเมน", <IdcardOutlined key="domains" />, "domain.view"],
            ["/certificates", "ใบรับรอง SSL", <LockOutlined key="certificates" />, "domain.view"],
            [
              "/expiry-rules",
              "การเตือนวันหมดอายุ",
              <ClockCircleOutlined key="r" />,
              "reminder.configure",
            ],
          ] as const
        ).map(([href, label, icon, permission]) => ({ href, label, icon, permission })),
      },
    ],
  },
  {
    label: "เฝ้าระวังและเหตุขัดข้อง",
    sections: [
      {
        label: "การเฝ้าระวัง",
        items: (
          [
            ["/monitoring", "ภาพรวมการเฝ้าระวัง", <RadarChartOutlined key="overview" />],
            ["/monitoring/problems", "ปัญหาที่เกิดอยู่", <AlertOutlined key="problems" />],
            ["/monitoring/hosts", "โฮสต์ที่เฝ้าระวัง", <CloudServerOutlined key="hosts" />],
            ["/monitoring/dashboards", "แดชบอร์ด Grafana", <AreaChartOutlined key="dashboards" />],
            ["/monitoring/sources", "แหล่งข้อมูล", <FundOutlined key="sources" />],
          ] as const
        ).map(([href, label, icon]) => ({ href, label, icon, permission: "monitoring.view" })),
      },
      {
        label: "เหตุขัดข้อง",
        items: (
          [
            ["/alerts", "ภาพรวมสัญญาณเตือน", <BellOutlined key="alerts" />, "alert.view"],
            ["/alerts/list", "รายการสัญญาณเตือน", <BarsOutlined key="list" />, "alert.view"],
            ["/incidents", "เหตุขัดข้อง", <FireOutlined key="incidents" />, "incident.view"],
            [
              "/incidents/assignments",
              "การมอบหมายงาน",
              <SolutionOutlined key="assignments" />,
              "incident.view",
            ],
            [
              "/incidents/reports",
              "สถิติเหตุขัดข้อง",
              <BarChartOutlined key="reports" />,
              "incident.view",
            ],
            [
              "/incidents/channels",
              "ช่องทางแจ้งเตือน",
              <SendOutlined key="channels" />,
              "notification.configure",
            ],
            [
              "/incidents/settings",
              "ตั้งค่าเหตุขัดข้อง",
              <SettingOutlined key="settings" />,
              "incident.configure",
            ],
          ] as const
        ).map(([href, label, icon, permission]) => ({ href, label, icon, permission })),
      },
    ],
  },
  {
    label: "ปฏิบัติการและสำรองข้อมูล",
    sections: [
      {
        label: "ปฏิบัติการ",
        items: (
          [
            ["/operations", "รายการปฏิบัติการ", <ThunderboltOutlined key="list" />, "operation.view"],
            ["/operations/targets", "สินทรัพย์ที่สั่งได้", <ControlOutlined key="t" />, "operation.view"],
            ["/operations/windows", "ช่วงบำรุงรักษา", <CalendarOutlined key="w" />, "operation.view"],
            [
              "/operations/settings",
              "นโยบายและความเสี่ยง",
              <SafetyOutlined key="s" />,
              "operation.view",
            ],
            [
              "/operations/connections",
              "การเชื่อมต่อ",
              <KeyOutlined key="c" />,
              "operation.configure",
            ],
          ] as const
        ).map(([href, label, icon, permission]) => ({ href, label, icon, permission })),
      },
      {
        label: "การสำรองข้อมูล",
        items: (
          [
            ["/backups", "แผนสำรองข้อมูล", <CloudUploadOutlined key="plans" />],
            ["/backups/policies", "นโยบายสำรองข้อมูล", <HistoryOutlined key="policies" />],
          ] as const
        ).map(([href, label, icon]) => ({ href, label, icon, permission: "backup.view" })),
      },
    ],
  },
  {
    label: "บำรุงรักษา",
    sections: [
      {
        label: "การบำรุงรักษา",
        items: (
          [
            ["/maintenance", "งานบำรุงรักษา", <ToolOutlined key="work" />, "maintenance.view"],
            ["/maintenance/plans", "แผนบำรุงรักษา", <ScheduleOutlined key="p" />, "maintenance.view"],
            ["/contracts", "สัญญา", <FileTextOutlined key="contracts" />, "maintenance.view"],
            ["/warranties", "การรับประกัน", <FileProtectOutlined key="warranties" />, "asset.view"],
          ] as const
        ).map(([href, label, icon, permission]) => ({ href, label, icon, permission })),
      },
      {
        label: "การเปลี่ยนแปลง",
        items: (
          [
            ["/changes", "คำขอเปลี่ยนแปลง", <SwapOutlined key="changes" />],
            ["/changes/settings", "หมวดและขั้นตอนอนุมัติ", <CheckSquareOutlined key="settings" />],
          ] as const
        ).map(([href, label, icon]) => ({ href, label, icon, permission: "change.view" })),
      },
    ],
  },
  {
    label: "ความจุและค่าใช้จ่าย",
    sections: [
      {
        label: "ความจุและค่าใช้จ่าย",
        items: (
          [
            ["/capacity", "ความจุ", <PieChartOutlined key="capacity" />, "capacity.view"],
            ["/capacity/allocation", "การจัดสรรทรัพยากร", <BlockOutlined key="a" />, "capacity.view"],
            ["/capacity/plans", "แผนเพิ่มความจุ", <RiseOutlined key="plans" />, "capacity.view"],
            ["/costs", "ค่าใช้จ่ายและงบประมาณ", <WalletOutlined key="costs" />, "cost.view"],
            ["/costs/items", "รายการค่าใช้จ่าย", <ProfileOutlined key="items" />, "cost.view"],
          ] as const
        ).map(([href, label, icon, permission]) => ({ href, label, icon, permission })),
      },
    ],
  },
  {
    label: "ผู้ดูแลระบบ",
    sections: [
      {
        label: "ผู้ใช้และสิทธิ์",
        items: [
          { href: "/users", label: "ผู้ใช้", icon: <UserOutlined />, permission: "user.view" },
          { href: "/teams", label: "ทีม", icon: <ApartmentOutlined />, permission: "team.manage" },
          { href: "/roles", label: "บทบาท", icon: <TeamOutlined />, permission: "role.view" },
          {
            href: "/permissions",
            label: "สิทธิ์",
            icon: <SafetyCertificateOutlined />,
            permission: "role.view",
          },
          {
            href: "/sessions",
            label: "เซสชัน",
            icon: <DesktopOutlined />,
            permission: "session.view",
          },
        ],
      },
      {
        label: "การตรวจสอบ",
        items: [
          {
            href: "/audit-logs",
            label: "บันทึกการใช้งาน",
            icon: <AuditOutlined />,
            permission: "audit.view",
          },
          {
            href: "/system",
            label: "สถานะระบบ",
            icon: <HeartOutlined />,
            permission: "system.view",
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
