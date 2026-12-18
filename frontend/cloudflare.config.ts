import { defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "unci",
		compatibilityDate: "2026-12-18",
		assets: {
			notFoundHandling: "single-page-application",
		},
	},
});
