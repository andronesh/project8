import { db } from "@project8/domain/database";
import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { expo } from "@better-auth/expo";
import { bearer } from "better-auth/plugins";
import * as schema from "@project8/domain/schema";

const ALLOWED_ORIGINS = (process.env.ALLOWED_ORIGINS || "").split(",").map((s) => s.trim()).filter((s) => s.length > 0);
const COOKIES_FOR_ALL = process.env.COOKIES_FOR_ALL === "true";

export const auth = betterAuth({
	basePath: "/auth",
	emailAndPassword: {
		enabled: true,
	},
	database: drizzleAdapter(db, {
		provider: "pg",
		schema,
	}),
	advanced: {
		database: {
			generateId: false,
		},
		...(COOKIES_FOR_ALL && {
			defaultCookieAttributes: {
				sameSite: "none",
				secure: true,
			},
		}),
	},
	plugins: [expo(), bearer()],
	trustedOrigins: ["project8://", ...ALLOWED_ORIGINS],
});
