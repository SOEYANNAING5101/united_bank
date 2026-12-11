import { useApi } from "@/hooks/useApi";
import { useInfiniteQuery } from "@tanstack/react-query";

const FILTERS = { all: "all", in: "money_in", out: "money_out" };
export function useTransactionsHistory(account_id, month, filter = "all") {
  const api = useApi();
  return useInfiniteQuery({
    queryKey: ["transactions", account_id, month, filter],
    queryFn: ({ pageParam }) =>
      api(
        `/api/accounts/history/${account_id}?month=${month}&page=${pageParam}&filter=${FILTERS[filter]}`,
      ),
    initialPageParam: 1,
    getNextPageParam: (lastPage) => lastPage.nextPage,
    enabled: Boolean(account_id && month),
  });
}