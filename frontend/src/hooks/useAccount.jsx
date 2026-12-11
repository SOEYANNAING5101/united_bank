import { useApi } from "@/hooks/useApi";
import { useQuery } from "@tanstack/react-query";

export function useAccount(account_id) {
  const api = useApi();
  return useQuery({
    queryKey: ["account", account_id],
    queryFn: () => api(`/api/accounts/${account_id}`),
    select: (res) => res.data,
    retry: (count, err) => err.status !== 404 && count < 2,
  });
}
