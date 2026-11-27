import { useQuery } from "@apollo/client";
import { PAYPAL_PUBLIC_CONFIG } from "../graphql/operations";

const ENV_ID = (import.meta.env.VITE_PAYPAL_CLIENT_ID || "").trim();

export function isUsablePayPalClientId(id) {
  const value = String(id || "").trim();
  return Boolean(value) && value !== "test" && !value.includes("[SENSITIVE]");
}

/** Client id from the build, or the public id the API already has. */
export function usePayPalPublicClient() {
  const bakedReady = isUsablePayPalClientId(ENV_ID);
  const { data, loading } = useQuery(PAYPAL_PUBLIC_CONFIG, {
    skip: bakedReady,
    fetchPolicy: "cache-first",
    errorPolicy: "ignore",
  });
  const remote = String(data?.paypalPublicConfig?.clientId || "").trim();
  const clientId = bakedReady ? ENV_ID : remote;
  return {
    clientId,
    ready: isUsablePayPalClientId(clientId),
    loading: !bakedReady && loading,
  };
}
