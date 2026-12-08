import {useApi} from './useApi'
import { useMutation,useQueryClient } from '@tanstack/react-query'
import { useIdempotencyKey } from "@/hooks/useIdempotencyKey"
export function useDealAction(id){
    const api = useApi();
    const queryClient = useQueryClient();
    const key = useIdempotencyKey()
    return useMutation({
        mutationFn:({action,body})=>
            api(`/api/deals/${id}/${action}`,
                {method:"POST",
                    body:body ??{},
                    idempotencyKey:key.get()
                }
            ),
            onSuccess:()=>{
                key.rotate();
                queryClient.invalidateQueries({queryKey:["deal",id]})
                queryClient.invalidateQueries({queryKey:["deals"]})
                queryClient.invalidateQueries({queryKey:["accounts"]})
                queryClient.invalidateQueries({queryKey:["dashboard"]})
            }
    })
}