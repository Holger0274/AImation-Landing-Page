'use client';

import { createContext, useContext, useMemo, type ReactNode } from 'react';

// Only paths cross the server/client boundary. Video descriptions and chapter
// data used to derive this list belong on their respective pages.
const Paths = createContext<ReadonlySet<string>>(new Set());

export default function TranslatedPaths({ paths, children }: { paths: string[]; children: ReactNode }) {
  const available = useMemo(() => new Set(paths), [paths]);
  return <Paths.Provider value={available}>{children}</Paths.Provider>;
}

export function useTranslatedPaths() {
  return useContext(Paths);
}
