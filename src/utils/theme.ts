import { computed, type ComputedRef, type Ref } from "vue";

import {
  darkTheme,
  type GlobalTheme,
  type GlobalThemeOverrides,
} from "naive-ui";

import { isArknightsSkin, useWikiDark } from "./useHostTheme";

// Naive UI derives hover / pressed states from colors via color math that can't
// parse `var(...)`, so the palettes below are concrete values. Keep them in sync
// with the design tokens they mirror. Fonts take no math and use the tokens.
const FONT_BODY = "var(--ak-font-body, sans-serif)";
const FONT_MONO = "var(--ak-font-mono, monospace)";

// Shape and type shared by every skin and both modes: square corners, the
// design system's body font and its 12 / 14 / 16px steps (--ak-fs-xs / -sm / -body).
const baseTokens: GlobalThemeOverrides["common"] = {
  fontFamily: FONT_BODY,
  fontFamilyMono: FONT_MONO,
  fontSize: "14px",
  fontSizeMini: "12px",
  fontSizeTiny: "12px",
  fontSizeSmall: "14px",
  fontSizeMedium: "14px",
  fontSizeLarge: "16px",
  fontSizeHuge: "16px",
  borderRadius: "0",
  borderRadiusSmall: "0",
};

// --ak-accent and its neighbours, light / dark.
const lightAccent: GlobalThemeOverrides["common"] = {
  primaryColor: "#0098dc",
  primaryColorHover: "#0075a9",
  primaryColorPressed: "#005a82",
  primaryColorSuppl: "#0098dc",
};
const darkAccent: GlobalThemeOverrides["common"] = {
  primaryColor: "#18d1ff",
  primaryColorHover: "#7ee5ff",
  primaryColorPressed: "#5ddcff",
  primaryColorSuppl: "#18d1ff",
};

interface NightPalette {
  /** Text on top of the accent color */
  onAccent: string;
  surface: string;
  subtle: string;
  text: string;
  textSubtle: string;
  border: string;
}

// MediaWiki Codex (Vector 2022) night palette.
const CODEX_NIGHT: NightPalette = {
  onAccent: "#101418",
  surface: "#101418",
  subtle: "#202122",
  text: "#eaecf0",
  textSubtle: "#a2a9b1",
  border: "#72777d",
};

// Arknights skin: --ak-accent-fg, --ak-bg-surface, --ak-bg-surface-2, --ak-fg,
// --ak-fg-muted, --ak-border-strong.
const ARKNIGHTS_NIGHT: NightPalette = {
  onAccent: "#000000",
  surface: "#1a1b1c",
  subtle: "#232425",
  text: "#f0f0f0",
  textSubtle: "#8d8d8d",
  border: "#4a4c4f",
};

const lightThemeOverrides: GlobalThemeOverrides = {
  common: { ...baseTokens, ...lightAccent },
};

// Maps Naive UI common tokens onto the host skin's night palette so components
// render the wiki theme natively instead of being re-skinned by CSS overrides.
const nightThemeOverrides = (palette: NightPalette): GlobalThemeOverrides => ({
  common: {
    ...baseTokens,
    ...darkAccent,
    baseColor: palette.onAccent,
    bodyColor: palette.surface,
    cardColor: palette.surface,
    modalColor: palette.surface,
    popoverColor: palette.surface,
    tableColor: palette.surface,
    tableHeaderColor: palette.subtle,
    inputColor: palette.subtle,
    inputColorDisabled: palette.subtle,
    actionColor: palette.subtle,
    textColorBase: palette.text,
    textColor1: palette.text,
    textColor2: palette.text,
    textColor3: palette.textSubtle,
    textColorDisabled: palette.textSubtle,
    placeholderColor: palette.textSubtle,
    iconColor: palette.textSubtle,
    closeIconColor: palette.textSubtle,
    borderColor: palette.border,
    dividerColor: palette.border,
  },
});

// Shallow-merges per component key (`common`, `Button`, ...) so a widget's own
// overrides win over the shared base on conflicting tokens.
const mergeThemeOverrides = (
  base: GlobalThemeOverrides,
  custom: GlobalThemeOverrides,
): GlobalThemeOverrides => {
  const merged: Record<string, unknown> = { ...base };
  for (const [key, value] of Object.entries(custom)) {
    merged[key] = {
      ...(merged[key] as object | undefined),
      ...value,
    };
  }
  return merged;
};

export const useTheme = (
  overrides: GlobalThemeOverrides = {},
): {
  theme: ComputedRef<GlobalTheme | null>;
  themeOverrides: ComputedRef<GlobalThemeOverrides>;
  isDark: Ref<boolean>;
} => {
  const isDark = useWikiDark();
  const nightOverrides = nightThemeOverrides(
    isArknightsSkin() ? ARKNIGHTS_NIGHT : CODEX_NIGHT,
  );

  const theme = computed(() => (isDark.value ? darkTheme : null));
  const themeOverrides = computed(() =>
    mergeThemeOverrides(
      isDark.value ? nightOverrides : lightThemeOverrides,
      overrides,
    ),
  );

  return { theme, themeOverrides, isDark };
};
