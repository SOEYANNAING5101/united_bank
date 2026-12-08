import { useApi } from '@/hooks/useApi';
import { useQuery } from '@tanstack/react-query'
export function useBankStatus (enabled) {
    const api = useApi()
    return useQuery({
        queryKey:['bank-status'],
        queryFn:()=>api("/api/transactions/bank-status"),
        enabled
    })

}