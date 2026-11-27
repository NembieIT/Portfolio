import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import { isUiDesign, type UiDesign } from './design';

const DESIGN_STORAGE_KEY = 'design';
const DEFAULT_DESIGN: UiDesign = 'editorial';

interface DesignContextValue {
  design: UiDesign;
  isOverridden: boolean;
  setDesign: (design: UiDesign) => void;
  resetDesign: () => void;
}

const DesignContext = createContext<DesignContextValue | null>(null);

interface DesignOverride {
  design: UiDesign;
  isOverridden: boolean;
}

function clearDesignQuery(): void {
  const url = new URL(window.location.href);
  if (!url.searchParams.has('design')) return;
  url.searchParams.delete('design');
  window.history.replaceState(null, '', url);
}

function resolveInitialOverride(): DesignOverride {
  const fromUrl = new URLSearchParams(window.location.search).get('design');
  if (isUiDesign(fromUrl)) return { design: fromUrl, isOverridden: true };

  const stored = window.localStorage.getItem(DESIGN_STORAGE_KEY);
  if (isUiDesign(stored)) return { design: stored, isOverridden: true };

  return { design: DEFAULT_DESIGN, isOverridden: false };
}

export function DesignProvider({ children }: { children: ReactNode }) {
  const [override, setOverride] = useState<DesignOverride>(resolveInitialOverride);

  const setDesign = useCallback((next: UiDesign) => {
    clearDesignQuery();
    window.localStorage.setItem(DESIGN_STORAGE_KEY, next);
    setOverride({ design: next, isOverridden: true });
  }, []);

  const resetDesign = useCallback(() => {
    clearDesignQuery();
    window.localStorage.removeItem(DESIGN_STORAGE_KEY);
    setOverride({ design: DEFAULT_DESIGN, isOverridden: false });
  }, []);

  const value = useMemo(
    () => ({ ...override, setDesign, resetDesign }),
    [override, setDesign, resetDesign],
  );

  return <DesignContext.Provider value={value}>{children}</DesignContext.Provider>;
}

export function useDesign(): DesignContextValue {
  const context = useContext(DesignContext);
  if (!context) {
    throw new Error('useDesign must be used within a DesignProvider');
  }
  return context;
}
