import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Simple localStorage helpers with TTL (milliseconds)
type TTLRecord<T> = {
  value: T
  expiresAt: number // epoch ms
}

export function setWithTTL<T>(key: string, value: T, ttlMs: number): void {
  if (typeof window === "undefined") return
  try {
    const record: TTLRecord<T> = {
      value,
      expiresAt: Date.now() + Math.max(0, ttlMs),
    }
    window.localStorage.setItem(key, JSON.stringify(record))
  } catch {
    // ignore storage errors (quota, privacy, etc.)
  }
}

export function getWithTTL<T>(key: string): T | null {
  if (typeof window === "undefined") return null
  try {
    const raw = window.localStorage.getItem(key)
    if (!raw) return null
    const record = JSON.parse(raw) as TTLRecord<T>
    if (!record || typeof record.expiresAt !== "number") return null
    if (Date.now() > record.expiresAt) {
      window.localStorage.removeItem(key)
      return null
    }
    return record.value as T
  } catch {
    return null
  }
}
