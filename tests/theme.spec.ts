import { effectScope, type EffectScope } from "vue";

import { afterEach, describe, expect, it } from "vitest";

import { useTheme } from "@/utils/theme";

let scope: EffectScope | undefined;
const setup = (...args: Parameters<typeof useTheme>) => {
  scope = effectScope();
  return scope.run(() => useTheme(...args))!;
};
const flush = () => new Promise((resolve) => setTimeout(resolve, 0));

afterEach(() => {
  scope?.stop();
  document.documentElement.className = "";
  document.body.className = "";
});

describe("naive-ui 主题跟设计系统走", () => {
  it("亮色也带直角、正文字体和强调色", () => {
    const { theme, themeOverrides } = setup();
    expect(theme.value).toBeNull();
    expect(themeOverrides.value.common).toMatchObject({
      borderRadius: "0",
      fontFamily: "var(--ak-font-body, sans-serif)",
      primaryColor: "#0098dc",
    });
  });

  it("切到暗色换成宿主皮肤的底色，字体和圆角不变", async () => {
    document.body.className = "skin-arknights";
    const { themeOverrides, isDark } = setup();
    document.documentElement.className = "skin-theme-clientpref-night";
    await flush();
    expect(isDark.value).toBe(true);
    expect(themeOverrides.value.common).toMatchObject({
      borderRadius: "0",
      primaryColor: "#18d1ff",
      cardColor: "#1a1b1c",
    });
  });

  it("其他皮肤的暗色用 Codex 底色", () => {
    document.documentElement.className = "skin-theme-clientpref-night";
    expect(setup().themeOverrides.value.common?.cardColor).toBe("#101418");
  });

  it("小部件自己的覆盖优先，没写的沿用公共值", () => {
    const { themeOverrides } = setup({
      common: { borderRadius: "4px" },
      Card: { paddingSmall: "0" },
    });
    expect(themeOverrides.value.common).toMatchObject({
      borderRadius: "4px",
      primaryColor: "#0098dc",
    });
    expect(themeOverrides.value.Card).toEqual({ paddingSmall: "0" });
  });
});
