import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const formatLocalDateTime = (
  timestamp: string | number | Date,
  options?: Intl.DateTimeFormatOptions
): string => {
  if (!timestamp) return "-";

  const date = new Date(timestamp);
  if (isNaN(date.getTime())) return "-";

  return date.toLocaleString("en-US", {
    year: "numeric",
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
    ...options,
  });
};

export const formatLocalDate = (
  timestamp: string | number | Date,
  options?: Intl.DateTimeFormatOptions
): string => {
  if (!timestamp) return "-";

  const date = new Date(timestamp);
  if (isNaN(date.getTime())) return "-";

  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "2-digit",
    ...options,
  });
};

export const formatLocalTime = (
  timestamp: string | number | Date,
  options?: Intl.DateTimeFormatOptions
): string => {
  if (!timestamp) return "-";

  const date = new Date(timestamp);
  if (isNaN(date.getTime())) return "-";

  return date.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    ...options,
  });
};
