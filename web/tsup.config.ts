import { defineConfig } from "tsup";

export default defineConfig({
  entry: {
    plans: "src/components/PlanTierCard.tsx",
    index: "src/index.ts",
    "cowardly-witch": "src/components/cowardly-witch/index.ts",
    moonlight: "src/components/cowardly-witch/Moonlight.tsx",
    openui: "src/openui/index.ts",
  },
  outDir: "dist-lib",
  format: ["esm"],
  dts: true,
  clean: true,
  sourcemap: true,
  external: [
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
