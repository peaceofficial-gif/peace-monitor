"use client";

import { useEffect, useMemo, useState } from "react";

type SseState<T> = {
  data: T;
  connected: boolean;
  lastEventAt?: number;
  error?: string;
};

export function useSse<T>(url: string, initialData: T): SseState<T> {
  const [data, setData] = useState<T>(initialData);
  const [connected, setConnected] = useState(false);
  const [lastEventAt, setLastEventAt] = useState<number | undefined>(undefined);
  const [error, setError] = useState<string | undefined>(undefined);

  const safeUrl = useMemo(() => url, [url]);

  useEffect(() => {
    const es = new EventSource(safeUrl);

    es.onopen = () => {
      setConnected(true);
      setError(undefined);
    };

    es.onmessage = (evt) => {
      try {
        const parsed = JSON.parse(evt.data) as T;
        setData(parsed);
        setLastEventAt(Date.now());
        setConnected(true);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Invalid SSE payload");
      }
    };

    es.onerror = () => {
      setConnected(false);
      setError("Disconnected");
    };

    const onTelemetryError = (evt: MessageEvent) => {
      try {
        const parsed = JSON.parse(evt.data) as { message?: string };
        setError(parsed.message || "Stream error");
      } catch {
        setError("Stream error");
      }
    };

    es.addEventListener("telemetry_error", onTelemetryError);

    return () => {
      es.removeEventListener("telemetry_error", onTelemetryError);
      es.close();
    };
  }, [safeUrl]);

  return { data, connected, lastEventAt, error };
}
