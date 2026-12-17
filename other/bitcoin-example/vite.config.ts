/* eslint-disable import/no-extraneous-dependencies */
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { nodePolyfills } from "vite-plugin-node-polyfills";

// https://vitejs.dev/config/
export default defineConfig({
  // Bitcoin libraries depend on Node globals/builtins (`global`, `Buffer`, `stream`).
  plugins: [react(), nodePolyfills()],
});
