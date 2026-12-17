/* eslint-disable import/no-extraneous-dependencies */
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { nodePolyfills } from "vite-plugin-node-polyfills";

// https://vitejs.dev/config/
export default defineConfig({
  // @taquito/signer pulls in Node-only deps (pbkdf2, cipher-base) that need `global` and `stream`.
  plugins: [react(), nodePolyfills()],
});
