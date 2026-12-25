/// <reference types="vite/client" />

interface ImportMetaEnv {
  // Optional: set when the API lives on a different origin than the frontend
  // (e.g. a deployed backend). Leave unset in development.
  readonly VITE_API_BASE_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
