"use client";

import { useEffect, useState } from "react";
import { business, type Weekday } from "@/content/data/business";
import { format } from "@/lib/format";

type OpenStatusProps = {
  labels: {
    openNow: string;
    closedNow: string;
    today: string;
    tomorrow: string;
    days: Record<Weekday, string>;
  };
  className?: string;
};

const WEEK: Weekday[] = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];

function istanbulNow() {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Istanbul",
    weekday: "long",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(new Date());
  const get = (type: string) => parts.find((part) => part.type === type)?.value ?? "";
  return {
    day: get("weekday").toLowerCase() as Weekday,
    minutes: Number(get("hour")) * 60 + Number(get("minute")),
  };
}

const toMinutes = (time: string) => {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
};

/**
 * "Open now · closes at 20:00" in Istanbul time, from business.hours.
 * Computed in the browser only (it depends on the visitor's current time),
 * so the server renders an empty placeholder of the same height.
 */
export function OpenStatus({ labels, className = "" }: OpenStatusProps) {
  const [text, setText] = useState<{ open: boolean; label: string } | null>(null);

  useEffect(() => {
    const update = () => {
      const now = istanbulNow();
      const today = business.hours.find((entry) => entry.day === now.day);
      if (today && !today.closed && today.open && today.close) {
        if (now.minutes >= toMinutes(today.open) && now.minutes < toMinutes(today.close)) {
          setText({ open: true, label: format(labels.openNow, { time: today.close }) });
          return;
        }
        if (now.minutes < toMinutes(today.open)) {
          setText({ open: false, label: format(labels.closedNow, { day: labels.today, time: today.open }) });
          return;
        }
      }
      // Find the next open day.
      const start = WEEK.indexOf(now.day);
      for (let offset = 1; offset <= 7; offset++) {
        const day = WEEK[(start + offset) % 7];
        const entry = business.hours.find((item) => item.day === day);
        if (entry && !entry.closed && entry.open) {
          const dayLabel = offset === 1 ? labels.tomorrow : labels.days[day];
          setText({ open: false, label: format(labels.closedNow, { day: dayLabel, time: entry.open }) });
          return;
        }
      }
    };
    update();
    const timer = window.setInterval(update, 60_000);
    return () => window.clearInterval(timer);
  }, [labels]);

  return (
    <p className={`flex min-h-6 items-center gap-2.5 text-sm ${className}`} aria-live="polite">
      {text ? (
        <>
          <span
            aria-hidden="true"
            className={`size-2 rounded-full ${text.open ? "bg-gold shadow-[0_0_10px_rgb(201_165_92/0.7)]" : "bg-stone/60"}`}
          />
          <span>{text.label}</span>
        </>
      ) : null}
    </p>
  );
}
