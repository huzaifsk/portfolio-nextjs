"use client";

import { useSyncExternalStore } from "react";

const STORAGE_KEY = "portfolio-manta";

export interface MantaToggleState {
  enabled: boolean;
}

const SERVER_SNAPSHOT: MantaToggleState = {
  enabled: true,
};

let currentState: MantaToggleState = SERVER_SNAPSHOT;
let hasHydrated = false;
const listeners = new Set<() => void>();

function emit(): void {
  for (const listener of listeners) {
    listener();
  }
}

function readStoredEnabled(): boolean {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === null) return true;
    return raw !== "0" && raw !== "false";
  } catch {
    return true;
  }
}

function writeStoredEnabled(enabled: boolean): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, enabled ? "1" : "0");
  } catch {
    // Ignore storage failures (private browsing / restricted storage).
  }
}

export function hydrateMantaStore(): void {
  if (typeof window === "undefined" || hasHydrated) return;
  hasHydrated = true;
  const enabled = readStoredEnabled();
  if (enabled !== currentState.enabled) {
    currentState = { enabled };
    emit();
  }
}

export function setMantaEnabled(enabled: boolean): void {
  hasHydrated = true;
  if (currentState.enabled === enabled) return;
  currentState = { enabled };
  if (typeof window !== "undefined") {
    writeStoredEnabled(enabled);
  }
  emit();
}

export function getMantaState(): MantaToggleState {
  return currentState;
}

export function getServerMantaState(): MantaToggleState {
  return SERVER_SNAPSHOT;
}

export function subscribeMantaState(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function useMantaState(): MantaToggleState {
  return useSyncExternalStore(
    subscribeMantaState,
    getMantaState,
    getServerMantaState
  );
}
