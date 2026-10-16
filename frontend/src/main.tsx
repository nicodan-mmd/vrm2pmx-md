import Clarity from "@microsoft/clarity";
import * as Sentry from "@sentry/react";
import React from "react";
import { createRoot } from "react-dom/client";
import { registerSW } from "virtual:pwa-register";
import ReactPWAInstallProvider from "react-pwa-install";
import App from "./App";
import "./app.css";
import { CLARITY_PROJECT_ID, SENTRY_RELEASE } from "./constants/appInfo";

const PWAInstallProvider = ReactPWAInstallProvider as React.ComponentType<{
  children?: React.ReactNode;
  enableLogging?: boolean;
}>;

Sentry.init({
  dsn: "https://6c85ff880cc188e3dc7f71851b4f317c@o4511099786231808.ingest.us.sentry.io/4511099792588800",
  environment: import.meta.env.MODE,
  release: SENTRY_RELEASE,
  sendDefaultPii: false,
});

if ((import.meta.env.PROD || import.meta.env.VITE_ENABLE_CLARITY === "true") && CLARITY_PROJECT_ID) {
  Clarity.init(CLARITY_PROJECT_ID);
}

if (import.meta.env.DEV) {
  // Prevent stale PWA cache from serving old preview logic while debugging.
  void navigator.serviceWorker.getRegistrations().then((registrations) => {
    for (const registration of registrations) {
      void registration.unregister();
    }
  });
} else {
  registerSW({
    immediate: true,
  });
}

createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <PWAInstallProvider>
      <App />
    </PWAInstallProvider>
  </React.StrictMode>,
);
