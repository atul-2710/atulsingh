"use client";

import { useEffect, useState } from "react";

const WEATHER_URL =
  "https://api.open-meteo.com/v1/forecast?latitude=30.77&longitude=76.57&current=temperature_2m,weather_code&timezone=Asia%2FKolkata";
const REFRESH_MS = 15 * 60 * 1000;

function weatherLabel(code: number): string {
  if (code === 0) return "Clear";
  if (code === 1) return "Mostly clear";
  if (code === 2) return "Partly cloudy";
  if (code === 3) return "Overcast";
  if (code === 45 || code === 48) return "Fog";
  if (code >= 51 && code <= 57) return "Drizzle";
  if (code >= 61 && code <= 67) return "Rain";
  if (code >= 71 && code <= 77) return "Snow";
  if (code >= 80 && code <= 82) return "Rain showers";
  if (code === 85 || code === 86) return "Snow showers";
  if (code >= 95) return "Thunderstorm";
  return "";
}

export function useCampusWeather() {
  const [weather, setWeather] = useState<string | null>(null);

  useEffect(() => {
    let disposed = false;
    let controller: AbortController | null = null;
    let timeout: number | undefined;

    async function refresh() {
      if (disposed || controller) return;
      const request = new AbortController();
      controller = request;
      timeout = window.setTimeout(() => request.abort(), 10000);
      try {
        const response = await fetch(WEATHER_URL, { signal: request.signal });
        if (!response.ok) throw new Error("Weather unavailable");
        const data: { current?: { temperature_2m?: unknown; weather_code?: unknown } } =
          await response.json();
        const temperature = data.current?.temperature_2m;
        const code = data.current?.weather_code;
        if (typeof temperature !== "number" || !Number.isFinite(temperature)) {
          throw new Error("Invalid weather response");
        }
        const label = typeof code === "number" ? weatherLabel(code) : "";
        if (!disposed) setWeather(`${Math.round(temperature)}°C${label ? `, ${label}` : ""}`);
      } catch {
        if (!disposed) setWeather(null);
      } finally {
        window.clearTimeout(timeout);
        controller = null;
      }
    }

    void refresh();
    const timer = window.setInterval(() => {
      if (!document.hidden) void refresh();
    }, REFRESH_MS);

    return () => {
      disposed = true;
      window.clearInterval(timer);
      window.clearTimeout(timeout);
      controller?.abort();
    };
  }, []);

  return weather;
}
