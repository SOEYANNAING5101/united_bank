import { useApi } from '@/hooks/useApi';
import { useQuery } from "@tanstack/react-query"
export function useBalanceChart (account_id,month){
    const api = useApi();
    return useQuery({
        queryKey: ['account-chart',account_id,month],
        queryFn: ()=>api(`/api/dashboard/chart?account_id=${account_id}&month=${month}`),
        select: (res)=>res.data,
        enabled: Boolean(account_id && month)
    })
}