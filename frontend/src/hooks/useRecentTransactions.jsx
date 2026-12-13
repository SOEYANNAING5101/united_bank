import { useQuery } from "@tanstack/react-query";
import { useApi } from "@/hooks/useApi";

export function useRecentTransactions(limit = 5) {
  const api = useApi();
  return useQuery({
    queryKey: ["transactions", "recent"],
    queryFn: () => api("/api/accounts/history/all"),
    select: (res) => res.transactions.slice(0, limit),
  });
}
