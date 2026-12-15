"use client";

import * as React from "react";

export function PwaRegistrar() {
  React.useEffect(() => {
    if (
      typeof window !== "undefined" &&
      "serviceWorker" in navigator &&
      (window.location.protocol === "https:" ||
        window.location.hostname === "localhost" ||
        window.location.hostname === "127.0.0.1")
    ) {
      navigator.serviceWorker.register("/sw.js").catch(() => {
        // Silent fail if blocked in restricted environments
      });
    }
  }, []);

  return null;
}
