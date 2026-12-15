import { createAuthClient } from "better-auth/react";

const apiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:3000";

export const authClient = createAuthClient({
	baseURL: apiBaseUrl,
	basePath: "/auth",
	fetchOptions: {
		credentials: "include",
	},
});
