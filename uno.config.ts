import presetUno from "@unocss/preset-uno";
import transformerDirectives from "@unocss/transformer-directives";
import { defineConfig } from "unocss";

export default defineConfig({
  presets: [presetUno()],
  shortcuts: {
    img: "border-solid block align-middle max-w-full h-auto",
  },
  theme: {
    // 同设计系统（MediaWiki Codex）的断点；没有 md：640 到 1120 之间不再分档，要更细就按小部件自己的宽度排（useWidgetLayout）
    breakpoints: {
      sm: "640px",
      lg: "1120px",
      xl: "1400px",
      "2xl": "1680px",
    },
    colors: {
      divider: "#a2a9b1",
      "primary-light": "#22bbff",
      disabled: "#9d9d9d",
      paper: "#f8f8f8",
      "primary-main": "#6a6aff",
      table: "#eaebee",
      wikitable: "#f8f9fa",
      "ooui-primary": "#2a4b8d",
    },
  },
  transformers: [transformerDirectives()],
});
