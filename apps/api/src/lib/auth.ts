import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { prisma } from "./db/prisma-client";
import { openAPI } from "better-auth/plugins"
import { getAPIVersionPath } from "./version";

export const auth = betterAuth({
    database: prismaAdapter(prisma, {
        provider: "postgresql", // or "mysql", "postgresql", ...etc
    }),
    basePath: `${getAPIVersionPath()}/auth`,
    plugins: [
        openAPI(),
    ],
});