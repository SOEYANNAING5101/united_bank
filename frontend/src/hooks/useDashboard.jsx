import { useQuery } from '@tanstack/react-query'
import { useApi } from './useApi'
import useProfileStatus from './useProfileStatus'

export function useDashboard(){
    const api = useApi();
    const {data:profileStatus} = useProfileStatus()
    return useQuery({
        queryKey:['dashboard'],
        queryFn:()=>api('/api/dashboard'),
        retry: 1,
        enabled: profileStatus?.isVerified === true
    })
}