// Types for the vendored Symbiote module (MIT, Copyright (c) 2026 Vishal Kaithoju).

export interface SymbioteOptions {
  /** Time in milliseconds. Defaults to a shorter sweep on phones. 0 switches instantly. */
  duration?: number
  /** Remembers the choice in localStorage. null leaves persistence to the host. */
  storageKey?: string | null
  /** Also toggles this class on <html>. */
  darkClass?: string | null
}

export interface SymbioteHandle {
  toggle: () => void
  destroy: () => void
}

export function symbiote(target: string | HTMLElement, options?: SymbioteOptions): SymbioteHandle
