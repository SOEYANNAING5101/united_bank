// import { useOutletContext } from "react-router-dom";

// export const usePageState = () => {
//   const context = useOutletContext() || {};
//   const { dashboardData, error, isLoading, profileStatus } = context;
//   if (profileStatus === undefined) {
//     return {
//       state: "LOADING",
//       isVerified: false,
//       accounts: [],
//       dashboardData: null,
//       error: null,
//     };
//   }
//   const isVerified = profileStatus?.isVerified === true;
//   if (!isVerified) {
//     return {
//       state: "UNVERIFIED",
//       isVerified,
//       accounts: [],
//       dashboardData: null,
//       error: null,
//     };
//   }
//   if (isLoading || (isVerified && !dashboardData && !error)) {
//     return {
//       state: "LOADING",
//       isVerified,
//       accounts: [],
//       dashboardData: null,
//       error: null,
//     };
//   }
//   const accounts = dashboardData?.data?.accounts || [];
//   if (accounts.length === 0) {
//     return {
//       state: "EMPTY",
//       isVerified,
//       accounts,
//       dashboardData,
//       error,
//     };
//   }
//   return {
//     state: "READY",
//     isVerified,
//     accounts,
//     dashboardData,
//   };
// };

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
