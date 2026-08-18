import type { StockMovement } from "@/lib/types";

export function formatMoney(value: number) {
  return new Intl.NumberFormat("en-ZA", {
    style: "currency",
    currency: "ZAR",
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatDate(iso: string) {
  return new Intl.DateTimeFormat("en-ZA", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(iso));
}

export function onHand(productId: string, movements: StockMovement[]) {
  return movements.reduce((qty, movement) => {
    if (movement.productId !== productId) return qty;
    if (movement.type === "in") return qty + movement.quantity;
    if (movement.type === "out") return qty - movement.quantity;
    return movement.quantity;
  }, 0);
}

export const dealStages = ["lead", "qualified", "proposal", "won", "lost"] as const;

export const projectStatuses = ["intake", "in_progress", "review", "done"] as const;

export function labelize(value: string) {
  return value.replaceAll("_", " ");
}
