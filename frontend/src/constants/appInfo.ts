import packageJson from "../../package.json";

export const APP_VERSION = packageJson.version;

export const SENTRY_RELEASE =
  import.meta.env.VITE_SENTRY_RELEASE?.trim() || `vrm2pmx-web@${APP_VERSION}`;

export const CLARITY_PROJECT_ID =
  import.meta.env.VITE_CLARITY_PROJECT_ID?.trim() || "yyfybvni5j";
