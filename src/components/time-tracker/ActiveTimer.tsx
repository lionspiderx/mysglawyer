"use client";

import { useState, useEffect } from "react";
import type { Client, Matter, TimeEntry } from "@/lib/timetracker";
import {
  generateId,
  formatDuration,
  getTodayDate,
  getEffectiveRate,
  formatHoursDecimal,
  formatCurrency,
} from "@/lib/timetracker";

interface Props {
  clients: Client[];
  matters: Matter[];
  entries: TimeEntry[];
  activeEntry: TimeEntry | null;
  onStart: (entry: TimeEntry) => void;
  onStop: (entry: TimeEntry) => void;
}

export function ActiveTimer({
  clients,
  matters,
  entries,
  activeEntry,
  onStart,
  onStop,
}: Props) {
  const [selectedClientId, setSelectedClientId] = useState("");
  const [selectedMatterId, setSelectedMatterId] = useState("");
  const [description, setDescription] = useState("");
  const [billable, setBillable] = useState(true);
  const [elapsed, setElapsed] = useState(0);

  const isRunning = activeEntry?.status === "running";

  const availableMatters = matters.filter(
    (m) => m.clientId === selectedClientId && m.status === "active",
  );

  // Live timer tick
  useEffect(() => {
    if (!isRunning || !activeEntry) {
      setElapsed(0);
      return;
    }
    const tick = () => {
      const start = new Date(activeEntry.startTime).getTime();
      setElapsed(Math.floor((Date.now() - start) / 1000));
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [isRunning, activeEntry]);

  // Sync form fields when active entry loads from storage
  useEffect(() => {
    if (activeEntry) {
      setSelectedClientId(activeEntry.clientId);
      setSelectedMatterId(activeEntry.matterId);
      setDescription(activeEntry.description);
      setBillable(activeEntry.billable);
    }
  }, [activeEntry]);

  const handleStart = () => {
    if (!selectedClientId || !selectedMatterId) return;
    const matter = matters.find((m) => m.id === selectedMatterId);
    const client = clients.find((c) => c.id === selectedClientId);
    const rate = getEffectiveRate(matter, client);

    const entry: TimeEntry = {
      id: generateId(),
      clientId: selectedClientId,
      matterId: selectedMatterId,
      description,
      date: getTodayDate(),
      startTime: new Date().toISOString(),
      endTime: null,
      duration: 0,
      billingRate: rate,
      billable,
      status: "running",
    };
    onStart(entry);
  };

  const handleStop = () => {
    if (!activeEntry) return;
    const now = new Date();
    const dur = Math.floor(
      (now.getTime() - new Date(activeEntry.startTime).getTime()) / 1000,
    );
    onStop({
      ...activeEntry,
      description,
      endTime: now.toISOString(),
      duration: dur,
      billable,
      status: "completed",
    });
    setSelectedClientId("");
    setSelectedMatterId("");
    setDescription("");
    setBillable(true);
  };

  // Today's summary
  const today = getTodayDate();
  const todayEntries = entries.filter(
    (e) => e.date === today && e.status === "completed",
  );
  const todaySeconds = todayEntries.reduce((s, e) => s + e.duration, 0);
  const todayBillable = todayEntries
    .filter((e) => e.billable)
    .reduce(
      (s, e) => s + formatHoursDecimal(e.duration) * e.billingRate,
      0,
    );

  const inputCls =
    "w-full rounded-lg border border-navy-200 bg-white px-4 py-2.5 text-navy-900 focus:border-gold-500 focus:outline-none focus:ring-2 focus:ring-gold-500/20 disabled:opacity-50 disabled:bg-navy-50 transition-colors";

  return (
    <div className="space-y-6">
      {/* Summary cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl border border-navy-200 p-4">
          <p className="text-xs font-medium text-navy-500 uppercase tracking-wide">
            Today&apos;s Time
          </p>
          <p className="mt-1 text-2xl font-bold text-navy-800 font-mono tabular-nums">
            {formatDuration(todaySeconds + (isRunning ? elapsed : 0))}
          </p>
        </div>
        <div className="bg-white rounded-xl border border-navy-200 p-4">
          <p className="text-xs font-medium text-navy-500 uppercase tracking-wide">
            Today&apos;s Entries
          </p>
          <p className="mt-1 text-2xl font-bold text-navy-800">
            {todayEntries.length}
          </p>
        </div>
        <div className="bg-white rounded-xl border border-navy-200 p-4">
          <p className="text-xs font-medium text-navy-500 uppercase tracking-wide">
            Today&apos;s Billable
          </p>
          <p className="mt-1 text-2xl font-bold text-gold-600">
            {formatCurrency(todayBillable)}
          </p>
        </div>
      </div>

      {/* Timer card */}
      <div className="bg-white rounded-xl border border-navy-200 shadow-sm p-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
          <h2 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-navy-800">
            Timer
          </h2>
          <div
            className={`text-4xl font-mono font-bold tabular-nums ${isRunning ? "text-green-600" : "text-navy-300"}`}
          >
            {formatDuration(elapsed)}
          </div>
        </div>

        {clients.length === 0 ? (
          <div className="text-center py-8 text-navy-500">
            <p className="text-lg font-medium">No clients yet</p>
            <p className="text-sm mt-1">
              Go to the <strong>Clients &amp; Matters</strong> tab to add your
              first client before tracking time.
            </p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-navy-700 mb-1">
                  Client
                </label>
                <select
                  value={selectedClientId}
                  onChange={(e) => {
                    setSelectedClientId(e.target.value);
                    setSelectedMatterId("");
                  }}
                  disabled={isRunning}
                  className={inputCls}
                >
                  <option value="">Select client...</option>
                  {clients.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-navy-700 mb-1">
                  Matter
                </label>
                <select
                  value={selectedMatterId}
                  onChange={(e) => setSelectedMatterId(e.target.value)}
                  disabled={isRunning || !selectedClientId}
                  className={inputCls}
                >
                  <option value="">
                    {selectedClientId
                      ? availableMatters.length === 0
                        ? "No active matters"
                        : "Select matter..."
                      : "Select client first"}
                  </option>
                  {availableMatters.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-navy-700 mb-1">
                Description
              </label>
              <input
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="What are you working on?"
                className={inputCls}
              />
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={billable}
                  onChange={(e) => setBillable(e.target.checked)}
                  className="w-4 h-4 rounded border-navy-300 text-gold-600 focus:ring-gold-500"
                />
                <span className="text-sm text-navy-700">Billable</span>
              </label>

              {isRunning ? (
                <button
                  onClick={handleStop}
                  className="rounded-lg bg-red-600 px-8 py-3 text-white font-semibold hover:bg-red-700 transition-colors flex items-center gap-2"
                >
                  <svg
                    className="w-5 h-5"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <rect x="5" y="5" width="10" height="10" rx="1" />
                  </svg>
                  Stop
                </button>
              ) : (
                <button
                  onClick={handleStart}
                  disabled={!selectedClientId || !selectedMatterId}
                  className="rounded-lg bg-green-600 px-8 py-3 text-white font-semibold hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center gap-2"
                >
                  <svg
                    className="w-5 h-5"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <polygon points="6,4 18,10 6,16" />
                  </svg>
                  Start
                </button>
              )}
            </div>

            {isRunning && (
              <div className="mt-4 flex items-center gap-2 text-sm text-green-700 bg-green-50 rounded-lg px-4 py-2">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500" />
                </span>
                Tracking time for{" "}
                <strong>
                  {clients.find((c) => c.id === selectedClientId)?.name}
                </strong>{" "}
                &mdash;{" "}
                {matters.find((m) => m.id === selectedMatterId)?.name}
              </div>
            )}
          </>
        )}
      </div>

      {/* Today's entries */}
      {todayEntries.length > 0 && (
        <div className="bg-white rounded-xl border border-navy-200 shadow-sm p-6">
          <h3 className="font-[family-name:var(--font-heading)] text-lg font-bold text-navy-800 mb-4">
            Today&apos;s Entries
          </h3>
          <div className="space-y-3">
            {todayEntries.map((entry) => {
              const client = clients.find((c) => c.id === entry.clientId);
              const matter = matters.find((m) => m.id === entry.matterId);
              return (
                <div
                  key={entry.id}
                  className="flex items-center justify-between py-2 border-b border-navy-100 last:border-0"
                >
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-navy-800 truncate">
                      {client?.name} &mdash; {matter?.name}
                    </p>
                    <p className="text-xs text-navy-500 truncate">
                      {entry.description || "No description"}
                    </p>
                  </div>
                  <div className="text-right ml-4 shrink-0">
                    <p className="text-sm font-mono font-semibold text-navy-800">
                      {formatDuration(entry.duration)}
                    </p>
                    {entry.billable && (
                      <p className="text-xs text-gold-600">
                        {formatCurrency(
                          formatHoursDecimal(entry.duration) *
                            entry.billingRate,
                        )}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
