/// <reference types="vite/client" />

import type { LumiApi } from "../preload/preload";

declare global {
  interface Window {
    lumi?: LumiApi;
  }
}
