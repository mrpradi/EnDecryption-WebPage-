/// <reference types="vite/client" />

declare module 'react' {
  export = React;
  export as namespace React;
  namespace React {
    type ReactNode = any;
    interface Context<T> {
      Provider: any;
      Consumer: any;
      displayName?: string;
    }
    function useState<T>(initialState: T | (() => T)): [T, (newState: T | ((prevState: T) => T)) => void];
    function useEffect(effect: () => void | (() => void), deps?: any[]): void;
    function useContext<T>(context: Context<T>): T;
    function createContext<T>(defaultValue: T): Context<T>;
  }
}

declare module 'react/jsx-runtime' {
  export const jsx: any;
  export const jsxs: any;
  export const Fragment: any;
}

declare namespace JSX {
  interface IntrinsicElements {
    [elemName: string]: any;
  }
}
