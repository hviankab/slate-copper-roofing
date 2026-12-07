import cloudflare from "@astrojs/cloudflare";
import react from "@astrojs/react";
import { d1 } from "@emdash-cms/cloudflare";
import icon from "astro-iconset";
import { defineConfig, fontProviders } from "astro/config";
import { fileURLToPath } from "node:url";
import emdash from "emdash/astro";
import { Features } from "lightningcss";

export default defineConfig({
	output: "server",
	adapter: cloudflare(),
	image: {
		layout: "constrained",
		responsiveStyles: true,
	},
	vite: {
		css: {
			// Keep light-dark() native so the footer theme switcher works in
			// production. For older browsers, Lightning CSS otherwise rewrites
			// it into variables that follow only prefers-color-scheme, which the
			// :root.light / :root.dark color-scheme rules in Base.astro can't
			// reach. Browsers without light-dark() get the light fallback in
			// tokens.css.
			lightningcss: { exclude: Features.LightDark },
		},
		ssr: {
			optimizeDeps: {
				// Pre-bundle so it isn't discovered mid-render, which would trigger
				// a Vite dep re-optimization and break in-flight worker imports
				// under the Cloudflare dev runner (workerd).
				include: ["astro-iconset/components"],
			},
		},
	},
	integrations: [
		react(),
		icon({
			// Only ship the Phosphor icons actually referenced in templates,
			// not the full @iconify-json/ph set (which adds megabytes to the
			// deployed worker bundle).
			include: {
				ph: [
					"arrow-right",
					"arrow-up-right",
					"phone",
					"phone-call",
					"envelope",
					"map-pin",
					"clock",
					"check",
					"list",
					"x",
					"seal-check",
					"shield-check",
					"star",
					"star-fill",
					"check-bold",
					"plus",
					"house-line",
					"hammer",
					"cloud-lightning",
					"drop",
					"magnifying-glass",
					"sun-horizon",
					"wind",
					"buildings",
					"certificate",
					"stack",
					"warning",
					"calendar-check",
					"quotes",
					"caret-down",
					"sparkle",
				],
			},
		}),
		emdash({
			database: d1({ binding: "DB", session: "auto", coalesce: true }),
			// English-only admin: leaves the other translation catalogs out of the
			// Worker bundle to fit the Workers free plan's 3 MB (gzip) script limit.
			admin: { locales: ["en"] },
			// No R2: uploads are disabled and images use external URLs.
			// See src/storage/no-storage.ts. To re-enable uploads, import r2
			// from @emdash-cms/cloudflare and use r2({ binding: "MEDIA" }).
			storage: {
				// Forward slashes: EmDash writes this path into a JS string, where
				// Windows backslashes would be read as escape characters.
				entrypoint: fileURLToPath(new URL("./src/storage/no-storage.ts", import.meta.url)).replaceAll("\\", "/"),
				config: {},
			},
		}),
	],
	fonts: [
		{
			provider: fontProviders.google(),
			name: "Instrument Sans",
			cssVariable: "--font-body",
			weights: [400, 500, 600, 700],
			fallbacks: ["sans-serif"],
		},
		{
			provider: fontProviders.google(),
			name: "Big Shoulders",
			cssVariable: "--font-display",
			weights: [700, 800, 900],
			fallbacks: ["Impact", "sans-serif"],
		},
		{
			provider: fontProviders.google(),
			name: "IBM Plex Mono",
			cssVariable: "--font-mono",
			weights: [500],
			fallbacks: ["monospace"],
		},
	],
	devToolbar: { enabled: false },
});
