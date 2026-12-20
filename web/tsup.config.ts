import { defineConfig } from "tsup";

export default defineConfig({
  entry: {
    clarity: "src/clarity/index.tsx",
    plans: "src/components/PlanTierCard.tsx",
    index: "src/index.ts",
    i18n: "src/i18n/index.ts",
    a11y: "src/a11y/index.ts",
    shortcuts: "src/shortcuts/index.ts",
    "data-viz": "src/data-viz/index.ts",
    "cowardly-witch": "src/components/cowardly-witch/index.ts",
    moonlight: "src/components/cowardly-witch/Moonlight.tsx",
    openui: "src/openui/index.ts",
    moji: "src/moji/index.tsx",
  },
  outDir: "dist-lib",
  format: ["esm"],
  dts: true,
  clean: true,
  sourcemap: true,
  external: [
    "cmdk",
    "react",
    "react-dom",
    "lucide-react",
    "react-parallax-tilt",
    "vaul",
    "@openuidev/react-ui",
    "@openuidev/react-lang",
    "zod",
    "zod/v4",
  ],
});
