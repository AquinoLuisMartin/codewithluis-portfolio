import type { CSSProperties } from "react";

/** Staggers the `rise` entrance animation, e.g. `style={riseDelay(120)}`. */
export const riseDelay = (ms: number) =>
  ({ "--rise-delay": `${ms}ms` }) as CSSProperties;
