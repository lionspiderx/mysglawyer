// ==================== Types ====================

export interface Client {
  id: string;
  name: string;
  email: string;
  defaultRate: number; // SGD per hour
  createdAt: string;
}

export interface Matter {
  id: string;
  clientId: string;
  name: string;
  description: string;
  rateOverride: number | null; // null = use client default
  status: "active" | "closed";
  createdAt: string;
}

export interface TimeEntry {
  id: string;
  clientId: string;
  matterId: string;
  description: string;
  date: string; // YYYY-MM-DD
  startTime: string; // ISO 8601
  endTime: string | null;
  duration: number; // seconds
  billingRate: number; // SGD per hour
  billable: boolean;
  status: "running" | "completed";
}

export type TabId = "timer" | "entries" | "clients" | "reports";

// ==================== Utilities ====================

export function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2);
}

export function formatDuration(totalSeconds: number): string {
  const h = Math.floor(totalSeconds / 3600);
  const m = Math.floor((totalSeconds % 3600) / 60);
  const s = Math.floor(totalSeconds % 60);
  return `${h.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
}

export function formatHoursDecimal(totalSeconds: number): number {
  return Math.round((totalSeconds / 3600) * 100) / 100;
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-SG", {
    style: "currency",
    currency: "SGD",
    minimumFractionDigits: 2,
  }).format(amount);
}

/** Round up to nearest 6-minute block (standard legal billing increment) */
export function roundToSixMinutes(seconds: number): number {
  const block = 360; // 6 min
  return Math.ceil(seconds / block) * block;
}

export function getTodayDate(): string {
  return new Date().toISOString().split("T")[0];
}

export function getEffectiveRate(
  matter: Matter | undefined,
  client: Client | undefined,
): number {
  return matter?.rateOverride ?? client?.defaultRate ?? 0;
}

// ==================== localStorage ====================

const KEYS = {
  CLIENTS: "tt_clients",
  MATTERS: "tt_matters",
  ENTRIES: "tt_entries",
  ACTIVE: "tt_active_timer",
} as const;

function readStorage<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage<T>(key: string, value: T): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(key, JSON.stringify(value));
}

export function loadClients(): Client[] {
  return readStorage<Client[]>(KEYS.CLIENTS, []);
}
export function persistClients(clients: Client[]): void {
  writeStorage(KEYS.CLIENTS, clients);
}

export function loadMatters(): Matter[] {
  return readStorage<Matter[]>(KEYS.MATTERS, []);
}
export function persistMatters(matters: Matter[]): void {
  writeStorage(KEYS.MATTERS, matters);
}

export function loadEntries(): TimeEntry[] {
  return readStorage<TimeEntry[]>(KEYS.ENTRIES, []);
}
export function persistEntries(entries: TimeEntry[]): void {
  writeStorage(KEYS.ENTRIES, entries);
}

export function loadActiveTimer(): TimeEntry | null {
  return readStorage<TimeEntry | null>(KEYS.ACTIVE, null);
}
export function persistActiveTimer(entry: TimeEntry | null): void {
  writeStorage(KEYS.ACTIVE, entry);
}

// ==================== CSV Export ====================

function escapeCSV(value: string): string {
  if (value.includes(",") || value.includes('"') || value.includes("\n")) {
    return `"${value.replace(/"/g, '""')}"`;
  }
  return value;
}

export function generateBillingCSV(
  entries: TimeEntry[],
  clients: Client[],
  matters: Matter[],
  dateFrom?: string,
  dateTo?: string,
): string {
  const clientMap = new Map(clients.map((c) => [c.id, c]));
  const matterMap = new Map(matters.map((m) => [m.id, m]));

  let filtered = entries.filter((e) => e.status === "completed");
  if (dateFrom) filtered = filtered.filter((e) => e.date >= dateFrom);
  if (dateTo) filtered = filtered.filter((e) => e.date <= dateTo);
  filtered.sort((a, b) => a.date.localeCompare(b.date));

  const lines: string[] = [];

  // Header row
  lines.push(
    "Date,Client,Matter,Description,Hours,Rate (SGD/hr),Amount (SGD),Billable",
  );

  let totalHours = 0;
  let totalAmount = 0;
  let billableHours = 0;
  let billableAmount = 0;

  for (const entry of filtered) {
    const client = clientMap.get(entry.clientId);
    const matter = matterMap.get(entry.matterId);
    const hours = formatHoursDecimal(roundToSixMinutes(entry.duration));
    const amount = hours * entry.billingRate;

    totalHours += hours;
    totalAmount += amount;
    if (entry.billable) {
      billableHours += hours;
      billableAmount += amount;
    }

    lines.push(
      [
        escapeCSV(entry.date),
        escapeCSV(client?.name ?? "Unknown"),
        escapeCSV(matter?.name ?? "Unknown"),
        escapeCSV(entry.description || "\u2014"),
        hours.toFixed(2),
        entry.billingRate.toFixed(2),
        amount.toFixed(2),
        entry.billable ? "Yes" : "No",
      ].join(","),
    );
  }

  // Blank line + summary
  lines.push("");
  lines.push("SUMMARY,,,,,,,");
  lines.push(`Total Entries,${filtered.length},,,,,,`);
  lines.push(`Total Hours,${totalHours.toFixed(2)},,,,,,`);
  lines.push(`Billable Hours,${billableHours.toFixed(2)},,,,,,`);
  lines.push(
    `Total Billable Amount,${formatCurrency(billableAmount).replace("$", "")},,,,,,`,
  );

  // Client breakdown
  lines.push("");
  lines.push("CLIENT SUMMARY,,,,,,,");
  lines.push("Client,Total Hours,Billable Hours,Total Amount (SGD),,,,");

  const clientSummary = new Map<
    string,
    { hours: number; billableHours: number; amount: number }
  >();
  for (const entry of filtered) {
    const client = clientMap.get(entry.clientId);
    const name = client?.name ?? "Unknown";
    const hours = formatHoursDecimal(roundToSixMinutes(entry.duration));
    const amount = hours * entry.billingRate;
    const prev = clientSummary.get(name) ?? {
      hours: 0,
      billableHours: 0,
      amount: 0,
    };
    prev.hours += hours;
    if (entry.billable) {
      prev.billableHours += hours;
      prev.amount += amount;
    }
    clientSummary.set(name, prev);
  }

  for (const [name, s] of clientSummary) {
    lines.push(
      `${escapeCSV(name)},${s.hours.toFixed(2)},${s.billableHours.toFixed(2)},${s.amount.toFixed(2)},,,,`,
    );
  }

  return lines.join("\n");
}

export function downloadCSV(csv: string, filename: string): void {
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
