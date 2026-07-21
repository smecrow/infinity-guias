"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { DeviceKind } from "@/components/tutorial/DeviceSelector";

export function useDetectedDevice(fallback: DeviceKind, includePc = false) {
  const [device, setDevice] = useState<DeviceKind>(fallback);
  const userSelected = useRef(false);

  const selectDevice = useCallback((nextDevice: DeviceKind) => {
    userSelected.current = true;
    setDevice(nextDevice);
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (userSelected.current) return;

      const userAgent = navigator.userAgent.toLowerCase();

      if (/iphone|ipad|ipod/.test(userAgent)) {
        setDevice("ios");
      } else if (/android/.test(userAgent)) {
        setDevice("android");
      } else if (includePc) {
        setDevice("pc");
      }
    }, 0);

    return () => window.clearTimeout(timer);
  }, [includePc]);

  return [device, selectDevice] as const;
}
