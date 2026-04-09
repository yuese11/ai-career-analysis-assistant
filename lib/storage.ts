import { STORAGE_KEY } from "@/lib/constants";
import type { CareerFormData } from "@/types";

export function saveFormData(data: CareerFormData) {
  if (typeof window === "undefined") {
    return;
  }

  window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function loadFormData(): CareerFormData | null {
  if (typeof window === "undefined") {
    return null;
  }

  const raw = window.sessionStorage.getItem(STORAGE_KEY);

  if (!raw) {
    return null;
  }

  try {
    return JSON.parse(raw) as CareerFormData;
  } catch {
    return null;
  }
}

export function clearFormData() {
  if (typeof window === "undefined") {
    return;
  }

  window.sessionStorage.removeItem(STORAGE_KEY);
}
