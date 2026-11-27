import { createContext, useContext, useMemo, useState } from "react";
import { useQuery } from "@apollo/client";
import { PLAN_CATALOG } from "../../graphql/operations";
import { PLANS } from "../../constants/plans";
import HomeStartDialog from "./HomeStartDialog";

const HomeStartContext = createContext({
  openStart: () => {},
});

export function useHomeStart() {
  return useContext(HomeStartContext);
}

export default function HomeStartProvider({ children }) {
  const { data } = useQuery(PLAN_CATALOG, { errorPolicy: "ignore" });
  const [state, setState] = useState({ open: false, mode: "trial", planId: "pro" });

  const openStart = ({ mode = "trial", planId = "pro" } = {}) => {
    setState({ open: true, mode, planId });
  };

  const planLabel = useMemo(() => {
    const plan = PLANS.find((item) => item.id === state.planId);
    if (!plan) return "";
    return plan.id === "basic"
      ? "Plan Semilla"
      : plan.id === "enterprise"
        ? "Plan Reino"
        : "Plan Crecimiento";
  }, [state.planId]);

  return (
    <HomeStartContext.Provider value={{ openStart }}>
      {children}
      <HomeStartDialog
        open={state.open}
        mode={state.mode}
        planId={state.planId}
        planLabel={planLabel}
        catalog={data?.planCatalog || []}
        onClose={() => setState((prev) => ({ ...prev, open: false }))}
      />
    </HomeStartContext.Provider>
  );
}
