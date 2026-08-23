"use client";

import { useEffect, useState } from "react";

interface DashboardGreetingProps {
  name: string;
}

export const getGreeting = (
  date: Date,
  timeZone: string = Intl.DateTimeFormat().resolvedOptions().timeZone,
) => {
  const hour = Number(
    new Intl.DateTimeFormat("en-US", {
      hour: "numeric",
      hourCycle: "h23",
      timeZone,
    }).format(date),
  );

  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
};

const getCurrentGreeting = () => getGreeting(new Date());

const DashboardGreeting = ({ name }: DashboardGreetingProps) => {
  const [greeting, setGreeting] = useState(getCurrentGreeting);

  useEffect(() => {
    const timer = window.setInterval(() => setGreeting(getCurrentGreeting()), 60_000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <h1
      suppressHydrationWarning
      className="mt-1 font-dm-sans text-2xl font-semibold tracking-tight text-text-primary sm:text-3xl"
    >
      {greeting}, {name}
    </h1>
  );
};

export default DashboardGreeting;
