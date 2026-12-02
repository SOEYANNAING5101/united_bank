import {useProfileStatus} from './useProfileStatus';
import {useAccounts} from './useAccounts'
export function usePageState(){
  const {data:profile,isPending:profileLoading} =  useProfileStatus()
  const {data:accounts =[],isLoading:accountsLoading} = useAccounts()
  if (profileLoading) return {state:'LOADING',accounts:[]}
  if (profile?.isVerified !== true) return {state:'UNVERIFIED',accounts:[]}
  if (accountsLoading) return {state:'LOADING',accounts:[]}
  if (accounts.length === 0) return {state:'EMPTY',accounts:[]}
  return {state: "READY",accounts,role:profile.role}
}
