import { useApi  } from "./useApi";
import { useMutation,useQueryClient } from "@tanstack/react-query";
import { useIdempotencyKey } from "@/hooks/useIdempotencyKey"
export function useAdminResolve(deal_id){
    const queryCleint = useQueryClient()
    const api = useApi();
    const key = useIdempotencyKey()
    return useMutation({
        mutationFn: (action)=>
            api(`/api/deals/admin/${deal_id}/${action}`,{method:'POST',body:{},idempotencyKey:key.get()}),
        onSuccess: ()=>{
            key.rotate()
            queryCleint.invalidateQueries({queryKey:["disputes"]})
            queryCleint.invalidateQueries({queryKey:["deals"]})
            queryCleint.invalidateQueries({queryKey:["accounts"]})
            queryCleint.invalidateQueries({queryKey:["deal",deal_id]})
        }
    })
}