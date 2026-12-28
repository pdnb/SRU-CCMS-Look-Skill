---
name: sru-ccms-look
description: Use when a Suratthani Rajabhat University (SRU) web system should look like SRU-CCMS or SRU-ITIM, or when asked for the center's blue title bar, ribbon menu (ริบบอน), two-sided sign-in card, Anuphan font, or "ปรับ layout/สี/ฟอนต์ ตาม SRU-CCMS".
---

# SRU-CCMS look

The shared look of the SRU Computer Center's systems: blue title bar, Office-style ribbon,
grey page, white cards, Anuphan. `templates/` holds a working version for Next.js App Router,
Ant Design 6 and Tailwind 4. For another stack, port the values below and the behavior of the ribbon.

If `D:\Projects\SRU-CCMS` is there, its `src/config/theme.ts` and `src/components/layout` are the
original. Where they differ from this file, they win.

## Values

| Use | Value |
|---|---|
| Primary, links, title bar | `#0958d9` (6.4:1 on white) |
| Primary dark / hover tint | `#003eb3` / `#e6f0ff` |
| Current ribbon button | `#d6e4ff`, border `#85a5ff` |
| Page / ribbon panel / table head | `#f5f5f5` / `#f8fafc` / `#f5f7fa` |
| Table row hover | `#f0f6ff` |
| Text / secondary text | black at 88% / 65% |
| Border | `#d9d9d9` |
| Error, success, warning text | `#cf1322`, `#237804`, `#874d00` |
| Sign-in side panel | `#001529` |
| Font | Anuphan 400, 500, 600, 700, self-hosted (`@fontsource/anuphan`) |
| Title bar height | 52px |

## Layout

- **Desktop (from 1024px):** the title bar (logo, organization, bell, account) and the ribbon stick
  to the top together. Content uses the full width. Breadcrumb, then title with actions at the right.
- **Ribbon:** tabs only switch the panel, buttons navigate. The tab of the current page is open. It
  collapses, and the choice is remembered. Arrow, Home, End and Escape keys work.
- **Phone:** the ribbon is hidden, and a drawer lists every page.
- **Sign-in:** a card with a dark side (logo, system name) and a form side; one column on phones.

## Steps

1. Read the project's shell, theme, menu and the tests that name colors or menu links.
   Without a clean git state, copy the files to a backup before replacing colors in bulk.
2. Change the theme and global CSS. Move the menu to one config file.
3. Group the menu into **at most 9 short tabs**; old groups become sections inside a tab.
   All tabs must fit at 1280px.
4. Adapt the templates: `appConfig`, permissions, API calls, storage keys, logo letters (`IM`).
   The menu and permissions in `navigation.tsx`, `AppShell.tsx` and the test are
   sample data; replace them together.
5. Replace leftover accent and grey utilities, and colors inside charts and maps. Look at the
   remaining hits by hand: categories in legends must stay distinct.
6. Update tests: a ribbon shows the links of one tab only, so check the full menu in the drawer.
7. Look at real screenshots at 1280, 1024 and 360px: sign-in, home, a table, a chart, the open
   drawer, the collapsed ribbon.

Ask before changing PDF reports: official documents usually stay in TH Sarabun.

## Common mistakes

| Symptom | Cause |
|---|---|
| Ribbon, drawer or breadcrumb text is blue | Ant Design colors every `a`; set the text color on the link |
| Last tab cut off at 1280px | Tab labels too long |
| Account button has no name on phones | Text hidden with `display: none`; use `sr-only` |
| Screen reader says the icon's name | Wrap menu icons in `aria-hidden` |
| Hydration warning about `caret-color` | Playwright's screenshot taken before hydration, not the page |
| Tab styles do not apply | The templates expect `<AntdRegistry layer>` and the `@layer` order in `globals.css` |
