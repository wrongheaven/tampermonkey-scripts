import globals from "globals";
import { defineConfig } from "eslint/config";

export default defineConfig([
	{ files: ["**/*.js"], languageOptions: { sourceType: "script" } },
	{ files: ["**/*.{js,mjs,cjs}"], languageOptions: { globals: globals.browser } },
	{
		rules: {
			"for-direction": "error",
			"no-debugger": "error",
			"no-dupe-args": "error",
			"no-dupe-keys": "error",
			"no-duplicate-case": "error",
			"no-empty": "warn",
			"no-extra-semi": "error",
			"no-sparse-arrays": "error",
			"no-undef": "error",
			"no-unused-vars": "warn",
			"no-unsafe-finally": "error",
			"valid-typeof": "error",
		},
	},
]);
