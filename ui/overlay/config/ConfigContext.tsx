import { createContext, useContext } from "react";
import { Config } from "../types";

const Context = createContext<Config | null>(null);

export const Provider = Context.Provider;

export function useConfig() {
  const v = useContext(Context);
  if (!v) throw new Error("Configuration context not provided");
  return v;
}
