import presetUno from "@unocss/preset-uno";
import transformerDirectives from "@unocss/transformer-directives";
import { defineConfig } from "unocss";

export default defineConfig({
  presets: [presetUno()],
  theme: {
    // 同设计系统（MediaWiki Codex）的断点；没有 md：640 到 1120 之间不再分档，要更细就按小部件自己的宽度排（useWidgetLayout）
    breakpoints: {
      sm: "640px",
      lg: "1120px",
      xl: "1400px",
      "2xl": "1680px",
    },
  },
  transformers: [transformerDirectives()],
});
