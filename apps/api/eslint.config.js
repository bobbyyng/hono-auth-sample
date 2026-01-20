import { nextJsConfig } from "@repo/eslint-config/next-js";
import baseConfig from '@hono/eslint-config'

/** @type {import("eslint").Linter.Config[]} */
export default [...baseConfig, ...nextJsConfig];
