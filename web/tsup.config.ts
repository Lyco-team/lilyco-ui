import { defineConfig } from "tsup";

export default defineConfig({
  entry: {
    index: "src/index.ts",
    "cowardly-witch": "src/components/cowardly-witch/index.ts",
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
  ],
});
