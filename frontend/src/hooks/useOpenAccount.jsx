import { useApi  } from "./useApi";
import { useMutation,useQueryClient } from "@tanstack/react-query";

export function useOpenAccount() {
    const api = useApi();
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn:(account_type)=>api('/api/accounts/create',{method:'POST',body:{account_type}}),
        onSuccess:()=>{
            queryClient.invalidateQueries({queryKey:['accounts']})
        }
    })
}