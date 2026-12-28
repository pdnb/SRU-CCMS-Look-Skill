import type { ThemeConfig } from "antd";

/**
 * The colors of SRU-CCMS. Those of states are darker than Ant Design's defaults so that
 * tag and button text reaches WCAG AA contrast (4.5:1). Their backgrounds are set
 * too, because tints generated from the darker colors come out grey. The primary color is
 * repeated as `--color-primary` for Tailwind in src/app/globals.css.
 */
export const themeConfig: ThemeConfig = {
  token: {
    fontFamily: "'Anuphan', 'Leelawadee UI', 'Segoe UI', sans-serif",
    fontSize: 15,
    // 6.4:1 on white, as a link or behind white text.
    colorPrimary: "#0958d9",
    colorInfo: "#0958d9",
    colorLink: "#0958d9",
    colorSuccess: "#237804",
    colorWarning: "#874d00",
    colorError: "#cf1322",
    colorSuccessBg: "#f6ffed",
    colorSuccessBorder: "#b7eb8f",
    colorWarningBg: "#fffbe6",
    colorWarningBorder: "#ffe58f",
    colorErrorBg: "#fff1f0",
    colorErrorBorder: "#ffccc7",
    colorInfoBg: "#e6f4ff",
    colorInfoBorder: "#91caff",
    colorTextDescription: "rgba(0, 0, 0, 0.65)",
    colorTextTertiary: "rgba(0, 0, 0, 0.65)",
    colorTextPlaceholder: "rgba(0, 0, 0, 0.6)",
  },
  components: {
    Card: { headerFontSize: 16, headerHeight: 48, headerPadding: 20, bodyPadding: 20 },
    Table: { headerBg: "#f5f7fa", headerSplitColor: "transparent", rowHoverBg: "#f0f6ff" },
  },
};
