"use client";

import { useEffect, useState } from "react";
import { getAnnouncements } from "@/lib/site";

export function AnnouncementBar() {
  const messages = getAnnouncements();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % messages.length);
    }, 4200);
    return () => window.clearInterval(id);
  }, [messages.length]);

  return (
    <div className="bg-narvya text-gold">
      <p className="animate-fade px-4 py-2 text-center text-[11px] tracking-[0.22em] uppercase" aria-live="polite" key={index}>
        {messages[index]}
      </p>
    </div>
  );
}
