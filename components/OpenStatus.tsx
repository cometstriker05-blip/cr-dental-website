"use client";

import { useEffect, useState } from "react";
import { openStatus } from "@/lib/hours";

/** The clinic's hours in words, then, once the page is running, whether it's open right now. */
export function OpenStatus({ className = "" }: { className?: string }) {
  const [now, setNow] = useState<ReturnType<typeof openStatus> | null>(null);
  useEffect(() => {
    const tick = () => setNow(openStatus());
    tick();
    const t = setInterval(tick, 60_000);
    return () => clearInterval(t);
  }, []);
  return (
    <p className={`open-status ${className}`} data-open={now?.open ? "" : undefined}>
      <i aria-hidden />
      {now ? now.text : "Monday to Saturday, 10 am to 1 pm and 5 to 9:30 pm"}
    </p>
  );
}
