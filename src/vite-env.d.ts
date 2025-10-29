/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_JAMES_API_URL: string
  readonly VITE_JAMES_API_TIMEOUT: string
  readonly VITE_JWT_ENABLED: string
  readonly VITE_APP_TITLE: string
  readonly VITE_REFRESH_INTERVAL: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
