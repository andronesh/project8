import { useApiClient } from "@project8/api-hooks";
import { useQuery } from "@tanstack/react-query";

export function useEmailsPaginatedQuery() {
	const apiClient = useApiClient();

	return useQuery({
		queryKey: ["emails"],
		queryFn: async () => {
			const response = await apiClient.api.emails.$get({ query: {} });

			if (!response.ok) {
				throw new Error("Failed to fetch all emails");
			}

			return response.json();
		},
	});
}
