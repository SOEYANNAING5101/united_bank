import { useApi } from "@/hooks/useApi";
import { useMutation } from "@tanstack/react-query";
export function useLookUpAccount() {
  const api = useApi();
  return useMutation({
    mutationFn: (accountNumber) => api(`/api/accounts/lookup/${accountNumber}`),
  });
}
