import { createContext, useContext, useRef, type ReactNode, type MutableRefObject } from "react";

const ScrollCtx = createContext<MutableRefObject<number> | null>(null);

export function ScrollProgressProvider({
  value,
  children,
}: {
  value: MutableRefObject<number>;
  children: ReactNode;
}) {
  return <ScrollCtx.Provider value={value}>{children}</ScrollCtx.Provider>;
}

export function useScrollProgressRef() {
  const ctx = useContext(ScrollCtx);
  const fallback = useRef(0);
  return ctx ?? fallback;
}
