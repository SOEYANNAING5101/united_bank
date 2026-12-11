import { useApi } from "./useApi";
import { useMutation, useQueryClient } from "@tanstack/react-query";
export function useUpdateLimit (account_id) {
      const api = useApi();
      const queryClient = useQueryClient();
      return useMutation({
        mutationFn: (limits) => api(`/api/accounts/${account_id}/limit`,{method:"PUT",body:limits}),
        onSuccess: ()=>{
            queryClient.invalidateQueries({queryKey:['account',account_id]})
            queryClient.invalidateQueries({queryKey:['accounts']})
        }
      })
}