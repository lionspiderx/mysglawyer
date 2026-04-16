"use client";

import { useState, useEffect, useCallback } from "react";
import type { Client, Matter, TimeEntry, TabId } from "@/lib/timetracker";
import {
  loadClients,
  persistClients,
  loadMatters,
  persistMatters,
  loadEntries,
  persistEntries,
  loadActiveTimer,
  persistActiveTimer,
} from "@/lib/timetracker";
import { ActiveTimer } from "@/components/time-tracker/ActiveTimer";
import { ClientsMatters } from "@/components/time-tracker/ClientsMatters";
import { TimeEntries } from "@/components/time-tracker/TimeEntries";
import { Reports } from "@/components/time-tracker/Reports";

const tabs: { id: TabId; label: string; icon: React.ReactNode }[] = [
  {
    id: "timer",
    label: "Track Time",
    icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    id: "entries",
    label: "Entries",
    icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
      </svg>
    ),
  },
  {
    id: "clients",
    label: "Clients & Matters",
    icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    id: "reports",
    label: "Reports",
    icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
  },
];

export default function TimeTrackerPage() {
  const [loaded, setLoaded] = useState(false);
  const [activeTab, setActiveTab] = useState<TabId>("timer");
  const [clients, setClients] = useState<Client[]>([]);
  const [matters, setMatters] = useState<Matter[]>([]);
  const [entries, setEntries] = useState<TimeEntry[]>([]);
  const [activeEntry, setActiveEntry] = useState<TimeEntry | null>(null);

  // Load from localStorage on mount
  useEffect(() => {
    setClients(loadClients());
    setMatters(loadMatters());
    setEntries(loadEntries());
    setActiveEntry(loadActiveTimer());
    setLoaded(true);
  }, []);

  // Persist to localStorage on changes (only after initial load)
  useEffect(() => {
    if (loaded) persistClients(clients);
  }, [clients, loaded]);
  useEffect(() => {
    if (loaded) persistMatters(matters);
  }, [matters, loaded]);
  useEffect(() => {
    if (loaded) persistEntries(entries);
  }, [entries, loaded]);
  useEffect(() => {
    if (loaded) persistActiveTimer(activeEntry);
  }, [activeEntry, loaded]);

  // ---- Timer handlers ----
  const handleTimerStart = useCallback((entry: TimeEntry) => {
    setActiveEntry(entry);
  }, []);

  const handleTimerStop = useCallback((completed: TimeEntry) => {
    setEntries((prev) => [...prev, completed]);
    setActiveEntry(null);
  }, []);

  // ---- Entry handlers ----
  const handleAddEntry = useCallback((entry: TimeEntry) => {
    setEntries((prev) => [...prev, entry]);
  }, []);

  const handleUpdateEntry = useCallback((entry: TimeEntry) => {
    setEntries((prev) => prev.map((e) => (e.id === entry.id ? entry : e)));
  }, []);

  const handleDeleteEntry = useCallback((id: string) => {
    setEntries((prev) => prev.filter((e) => e.id !== id));
  }, []);

  // ---- Client handlers ----
  const handleAddClient = useCallback((client: Client) => {
    setClients((prev) => [...prev, client]);
  }, []);

  const handleUpdateClient = useCallback((client: Client) => {
    setClients((prev) =>
      prev.map((c) => (c.id === client.id ? client : c)),
    );
  }, []);

  const handleDeleteClient = useCallback((id: string) => {
    setClients((prev) => prev.filter((c) => c.id !== id));
  }, []);

  // ---- Matter handlers ----
  const handleAddMatter = useCallback((matter: Matter) => {
    setMatters((prev) => [...prev, matter]);
  }, []);

  const handleUpdateMatter = useCallback((matter: Matter) => {
    setMatters((prev) =>
      prev.map((m) => (m.id === matter.id ? matter : m)),
    );
  }, []);

  const handleDeleteMatter = useCallback((id: string) => {
    setMatters((prev) => prev.filter((m) => m.id !== id));
  }, []);

  // Loading skeleton
  if (!loaded) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
          <div className="animate-pulse space-y-6">
            <div className="h-8 bg-navy-200 rounded w-48" />
            <div className="h-12 bg-navy-100 rounded" />
            <div className="h-64 bg-white rounded-xl border border-navy-200" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        {/* Page header */}
        <div className="mb-8">
          <h1 className="font-[family-name:var(--font-heading)] text-3xl font-bold text-navy-800">
            Time Tracker
          </h1>
          <p className="mt-1 text-navy-500">
            Track billable hours, manage clients and matters, and export
            timesheets for billing.
          </p>
        </div>

        {/* Tab navigation */}
        <div className="border-b border-navy-200 mb-8">
          <nav className="-mb-px flex gap-1 overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 whitespace-nowrap px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === tab.id
                    ? "border-gold-500 text-gold-600"
                    : "border-transparent text-navy-500 hover:text-navy-700 hover:border-navy-300"
                }`}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Tab content */}
        {activeTab === "timer" && (
          <ActiveTimer
            clients={clients}
            matters={matters}
            entries={entries}
            activeEntry={activeEntry}
            onStart={handleTimerStart}
            onStop={handleTimerStop}
          />
        )}

        {activeTab === "entries" && (
          <TimeEntries
            entries={entries}
            clients={clients}
            matters={matters}
            onAdd={handleAddEntry}
            onUpdate={handleUpdateEntry}
            onDelete={handleDeleteEntry}
          />
        )}

        {activeTab === "clients" && (
          <ClientsMatters
            clients={clients}
            matters={matters}
            onAddClient={handleAddClient}
            onUpdateClient={handleUpdateClient}
            onDeleteClient={handleDeleteClient}
            onAddMatter={handleAddMatter}
            onUpdateMatter={handleUpdateMatter}
            onDeleteMatter={handleDeleteMatter}
          />
        )}

        {activeTab === "reports" && (
          <Reports
            entries={entries}
            clients={clients}
            matters={matters}
          />
        )}
      </div>
    </div>
  );
}
