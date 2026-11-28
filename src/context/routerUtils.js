import { createContext, useContext } from 'react';

export const RouterContext = createContext({
  path: '/',
  navigate: () => {},
});

export function normalizePath(pathname) {
  if (!pathname) return '/';
  let clean = pathname.split('?')[0].split('#')[0];
  if (!clean.startsWith('/')) clean = '/' + clean;
  if (clean.length > 1 && !clean.endsWith('/')) clean += '/';
  return clean;
}

export function useRouter() {
  return useContext(RouterContext);
}
