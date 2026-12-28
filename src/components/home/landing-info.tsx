"use client";

import { useSyncExternalStore } from "react";
import { useCampusWeather } from "@/hooks/use-campus-weather";
import styles from "./landing.module.css";

const formatter = new Intl.DateTimeFormat("en-IN", {
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
  timeZone: "Asia/Kolkata",
});

function subscribeClock(callback: () => void) {
  const timer = window.setInterval(callback, 1000);
  return () => window.clearInterval(timer);
}

const getClock = () => `${formatter.format(new Date())} IST`;
const getServerClock = () => "--:-- IST";

export function LandingInfo() {
  const time = useSyncExternalStore(subscribeClock, getClock, getServerClock);
  const weather = useCampusWeather();

  return (
    <div className={styles.info}>
      <div className={styles.time}>{time}</div>
      <div>Chandigarh University, India</div>
      {weather && <div>{weather}</div>}
    </div>
  );
}
