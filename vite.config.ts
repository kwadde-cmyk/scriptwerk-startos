import type { Plugin } from "vite";
import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { nitro } from "nitro/vite";
// @ts-expect-error JS plugin alongside the TS vite config
import { grokPwaPlugin } from "./scripts/grok-pwa-plugin.mjs";
// @ts-expect-error JS plugin alongside the TS vite config
import { appEnvPlugin } from "./scripts/app-env-plugin.mjs";
// @ts-expect-error JS plugin alongside the TS vite config
import { attachBitcoindProxy } from "./scripts/bitcoind-proxy.mjs";

function bitcoindProxyPlugin(): Plugin {
  return {
    name: "scriptwerk-bitcoind-proxy",
    configureServer(server) {
      attachBitcoindProxy(server.middlewares);
    },
    configurePreviewServer(server) {
      attachBitcoindProxy(server.middlewares);
    },
  };
}

const LEDGER_PROCESS: [string, string][] = [
  ["process.nextTick", "((fn)=>queueMicrotask(fn))"],
  ["process.browser", "true"],
  ["process.version", JSON.stringify("v20.0.0")],
  ["process.stdout", "undefined"],
  ["process.stderr", "undefined"],
];

/** Client only. A global define also rewrites the Node server and the page never starts. */
function ledgerProcessPlugin(): Plugin {
  return {
    name: "scriptwerk-ledger-process",
    applyToEnvironment(env) {
      return env.name === "client";
    },
    transform(code, id) {
      if (!/node_modules\/(?:\.pnpm\/)?(?:ledger-bitcoin|readable-stream|process-nextick-args|safe-buffer|string_decoder)\//.test(id)) {
        return null;
      }
      if (!code.includes("process.")) return null;
      let next = code;
      for (const [key, value] of LEDGER_PROCESS) {
        if (next.includes(key)) next = next.split(key).join(value);
      }
      return next === code ? null : { code: next, map: null };
    },
  };
}

// `0.0.0.0:8080` is the live-preview contract — don't change host/port.
// The dev server starts once `src/router.tsx` and `src/routes/` exist — see
// AGENTS.md § "First scaffold".
export default defineConfig(({ command, isPreview }) => ({
  server: {
    host: "0.0.0.0",
    port: 8080,
    strictPort: true,
    // LAN / .local / Pi-hole-Namen, sonst 403 „Blocked request. This host“
    allowedHosts: true,
  },
  preview: {
    host: "127.0.0.1",
    port: 8081,
    strictPort: true,
    allowedHosts: true,
  },
  resolve: { tsconfigPaths: true },
  optimizeDeps: {
    exclude: ["bitbox-api"],
    esbuildOptions: {
      define: Object.fromEntries(LEDGER_PROCESS),
    },
  },
  ssr: {
    external: ["bitbox-api", "@ledgerhq/hw-transport-webhid", "ledger-bitcoin"],
  },
  plugins: [
    // Dev-only /__app-env, read by scripts/check-auth-invariant.mjs.
    appEnvPlugin(),
    // PWA head + ?install=1 tutorial page; runs before Start/Nitro.
    grokPwaPlugin(),
    bitcoindProxyPlugin(),
    ledgerProcessPlugin(),
    tailwindcss(),
    tanstackStart(),
    ...(command === "build" || isPreview
      ? [
          nitro({
            preset: process.env.NITRO_PRESET === "node-server" ? "node-server" : "vercel",
            // Auto-registers server/middleware/* (the PWA install page +
            // manifest + head-tag middleware). Nitro v3 defaults serverDir to
            // false, so removing this silently unwires /?install=1 on deploys.
            serverDir: "./server",
          }),
        ]
      : []),
    viteReact(),
  ],
}));
