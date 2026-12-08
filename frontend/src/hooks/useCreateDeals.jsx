import {useApi} from './useApi';
import {useMutation,useQueryClient} from '@tanstack/react-query'
import { useIdempotencyKey } from "@/hooks/useIdempotencyKey"
export function useCreateDeal(){
    const api = useApi();
    const queryClient = useQueryClient();
    const key = useIdempotencyKey()
    return useMutation({
        mutationFn:(body)=>api('/api/deals',
            {method:'POST',body,idempotencyKey:key.get()}
        ),
        onSuccess:()=>{
            key.rotate()
            queryClient.invalidateQueries({queryKey:['deals']})
            queryClient.invalidateQueries({queryKey:['dashboard']})
        }
    })
}