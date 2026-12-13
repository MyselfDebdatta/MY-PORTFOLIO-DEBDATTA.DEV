/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_EMAILJS_SERVICE_ID?: string;
  readonly VITE_EMAILJS_TEMPLATE_CONTACT?: string;
  readonly VITE_EMAILJS_TEMPLATE_AUTOREPLY?: string;
  readonly VITE_EMAILJS_PUBLIC_KEY?: string;
  readonly VITE_GOOGLE_SHEETS_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
