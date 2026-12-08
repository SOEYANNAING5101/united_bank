import { useState } from "react";
import { Landmark } from "lucide-react";
// stripe
import { loadConnectAndInitialize } from "@stripe/connect-js";
import {
  ConnectAccountOnboarding,
  ConnectComponentsProvider,
} from "@stripe/react-connect-js";

import { useApi } from "@/hooks/useApi";
const LinkBankPanel = ({onLinked }) => {
  const api = useApi();
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);
  const [connectInstance, setConnectInstance] = useState(null);
  const startLinking = async () => {
    setBusy(true);
    setError(null);
    try {
      const connectData = await api("/api/transactions/connect-bank", {
        method: "POST",
      });
      const instance = loadConnectAndInitialize({
        publishableKey: import.meta.env.VITE_STRIPE_PUBLIC_KEY,
        fetchClientSecret: async () => connectData.client_secret,
      });
      setConnectInstance(instance);
    } catch (error) {
      setError(error.message || "Could not start bank link. Please try again.");
    } finally {
      setBusy(false);
    }
  };
  if (connectInstance) {
    return (
      <ConnectComponentsProvider connectInstance={connectInstance}>
        <ConnectAccountOnboarding
          onExit={() => {
            setConnectInstance(null);
            onLinked();
          }}
        />
      </ConnectComponentsProvider>
    );
  }
  return (
    <div className="flex flex-col items-start gap-3">
      <div className="flex items-center gap-2 text-gray-900">
        <Landmark size={16} className="text-gray-500" />
        <p className="text-sm font-semibold">Link a bank account to withdraw</p>
      </div>
      <p className="text-xs text-gray-500">
        Stripe verifies your details and bank. This is test mode, so use
        Stripe's test data.
      </p>
      {error && <p className="text-xs text-red-600">{error}</p>}
      <button
        type="button"
        onClick={startLinking}
        disabled={busy}
        className="bg-blue-700 hover:bg-blue-800 text-white text-xs md:text-sm font-semibold rounded-md px-3 py-2 cursor-pointer disabled:bg-gray-400 disabled:cursor-not-allowed"
      >
        {busy ? "Opening Stripe…" : "Link bank"}
      </button>
    </div>
  );
};
export default LinkBankPanel;
