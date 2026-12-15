import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import * as svc from "../services/farmService.js";

const FarmContext = createContext(null);

// Талбай, бүртгэлийн өгөгдлийг нэг дор барьж, бүх хуудсанд өгнө
export function FarmProvider({ children }) {
  const [state, setState] = useState({ status: "loading", fields: [], logs: [] });

  const refresh = useCallback(async () => {
    try {
      const [fields, logs] = await Promise.all([svc.getFields(), svc.getLogs()]);
      setState({ status: "ready", fields, logs });
    } catch (e) {
      console.error(e);
      setState((s) => ({ ...s, status: "error" }));
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const actions = useMemo(() => {
    const wrap = (fn) => async (...args) => {
      await fn(...args);
      await refresh();
    };
    return {
      saveField: wrap(svc.saveField),
      deleteField: wrap(svc.deleteField),
      saveLog: wrap(svc.saveLog),
      deleteLog: wrap(svc.deleteLog),
      resetData: wrap(svc.resetData),
    };
  }, [refresh]);

  const value = useMemo(() => ({ ...state, ...actions }), [state, actions]);
  return <FarmContext.Provider value={value}>{children}</FarmContext.Provider>;
}

export function useFarm() {
  const ctx = useContext(FarmContext);
  if (!ctx) throw new Error("useFarm must be used inside <FarmProvider>");
  return ctx;
}
