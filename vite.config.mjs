import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

// Note: package.json intentionally has no `"type": "module"`. With it, the
// bundler applies Node-style CommonJS interop to the app's imports, and
// `import Loader from "react-loader-spinner"` (and similar CJS packages that
// set `__esModule`) resolves to the whole exports object instead of the
// component, crashing pages at runtime (React error #130).

// Base path the app is served from. CRA used "homepage" for this; the app was
// always served from the site root.
const base = "/";

export default defineConfig(({ mode }) => {
  // Load REACT_APP_* variables from .env files (with $VAR expansion) and from
  // the process environment, exactly like Create React App did.
  const env = loadEnv(mode, process.cwd(), "REACT_APP_");

  // Keep the existing `process.env.*` references in the source working.
  const processEnv = {
    "process.env.PUBLIC_URL": JSON.stringify(base.replace(/\/$/, "")),
  };
  for (const [key, value] of Object.entries(env)) {
    processEnv[`process.env.${key}`] = JSON.stringify(value);
  }

  return {
    base,
    plugins: [react()],
    envPrefix: ["VITE_", "REACT_APP_"],
    define: processEnv,
    css: {
      preprocessorOptions: {
        scss: {
          // Bootstrap 4's Sass sources (and this project's own `@import`s)
          // trigger Dart Sass deprecation warnings; they don't affect output.
          silenceDeprecations: [
            "import",
            "global-builtin",
            "color-functions",
            "if-function",
            "abs-percent",
          ],
        },
      },
      lightningcss: {
        // owl.carousel's CSS contains old IE star hacks (e.g. `*display`),
        // which browsers ignore anyway; let the minifier drop them.
        errorRecovery: true,
      },
    },
    server: {
      port: 3000,
    },
    build: {
      // Same output directory as Create React App, used by the Dockerfile
      // and `yarn start` (serve -s build).
      outDir: "build",
      // The app is a single bundle (~220 kB gzipped); don't warn about it.
      chunkSizeWarningLimit: 1000,
    },
  };
});
