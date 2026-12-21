
import { bindings, defineConfig, exports, triggers } from "cf/config";

export default defineConfig({
	worker: {
		name: "hip-hop-da-world",
		compatibilityDate: "2026-02-24",
		compatibilityFlags: ["nodejs_compat"],
		entrypoint: "./src/worker.ts",
		triggers: [
			triggers.scheduled({
				schedule: "* * * * *",
			}),
		],
		env: {
			DB: bindings.d1({
				name: "my-emdash-site",
			}),
			MEDIA: bindings.r2({
				name: "my-emdash-media",
			}),
			SESSION: bindings.kv({
				id: "9fa28c4a91e14d0f90d3c6c9ea519003",
			}),
			EMDASH_ROOMS: bindings.durableObject({
				worker: "hip-hop-da-world",
				exportName: "EmDashRoom",
			}),
		},
		exports: {
			EmDashRoom: exports.durableObject({
				storage: "sqlite",
			}),
		},
	},
});
