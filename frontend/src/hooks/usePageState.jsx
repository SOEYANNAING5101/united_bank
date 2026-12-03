import { useProfileStatus } from "./useProfileStatus";
import { useAccounts } from "./useAccounts";
export function usePageState() {
  const {
    data: profile,
    isPending: profileLoading,
    isError: isProfileError,
    error:profileError,
    refetch: retryProfile,
  } = useProfileStatus();
  const {
    data: accounts = [],
    isLoading: accountsLoading,
    isError: isAccountsError,
    error:accountsError,
    refetch: retryAccounts,
  } = useAccounts();
  if (profileLoading) return { state: "LOADING", accounts: [] };
  if (isProfileError) return { state: "ERROR", accounts: [] ,error:profileError,retry:retryProfile};
  if (profile?.isVerified !== true) return { state: "UNVERIFIED", accounts: [],role:profile?.role };
  if (accountsLoading) return { state: "LOADING", accounts: [] };
  if (isAccountsError) return { state: "ERROR", accounts: [] ,error:accountsError,retry:retryAccounts};
  if (accounts.length === 0) return { state: "NO_ACCOUNT", accounts: [],role:profile?.role };
  return { state: "READY", accounts, role: profile.role };
}
