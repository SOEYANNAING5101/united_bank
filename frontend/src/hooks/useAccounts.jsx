import { useQuery } from "@tanstack/react-query";
import {useApi} from './useApi'
import {useProfileStatus} from './useProfileStatus'
export function useAccounts(){
    const api = useApi();
    const { data: profileStatus } = useProfileStatus();
    return useQuery({
        queryKey:['accounts'],
        queryFn:()=>api("/api/accounts"),
        enabled: profileStatus?.isVerified === true,
        select:(res)=>(res?.accounts ?? []).filter((a)=>a.status ==='ACTIVE'),
        staleTime:1000*60
    })
}