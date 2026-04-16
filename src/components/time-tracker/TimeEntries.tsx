"use client";

import { useState } from "react";
import type { Client, Matter, TimeEntry } from "@/lib/timetracker";
import {
  generateId,
  formatDuration,
  formatHoursDecimal,
  formatCurrency,
  getTodayDate,
  getEffectiveRate,
} from "@/lib/timetracker";

interface Props {
  entries: TimeEntry[];
  clients: Client[];
  matters: Matter[];
  onAdd: (entry: TimeEntry) => void;
  onUpdate: (entry: TimeEntry) => void;
  onDelete: (id: string) => void;
}

const inputCls =
  "w-full rounded-lg border border-navy-200 bg-white px-3 py-2 text-sm text-navy-900 focus:border-gold-500 focus:outline-none focus:ring-2 focus:ring-gold-500/20 transition-colors";

export function TimeEntries({
  entries,
  clients,
  matters,
  onAdd,
  onUpdate,
  onDelete,
}: Props) {
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [filterClient, setFilterClient] = useState("");
  const [filterDateFrom, setFilterDateFrom] = useState("");
  const [filterDateTo, setFilterDateTo] = useState("");

  // Manual entry form state
  const [formClient, setFormClient] = useState("");
  const [formMatter, setFormMatter] = useState("");
  const [formDate, setFormDate] = useState(getTodayDate());
  const [formHours, setFormHours] = useState("");
  const [formMinutes, setFormMinutes] = useState("");
  const [formDesc, setFormDesc] = useState("");
  const [formBillable, setFormBillable] = useState(true);

  const completed = entries
    .filter((e) => e.status === "completed")
    .sort((a, b) => b.date.localeCompare(a.date) || b.startTime.localeCompare(a.startTime));

  // Apply filters
  let filtered = completed;
  if (filterClient) filtered = filtered.filter((e) => e.clientId === filterClient);
  if (filterDateFrom) filtered = filtered.filter((e) => e.date >= filterDateFrom);
  if (filterDateTo) filtered = filtered.filter((e) => e.date <= filterDateTo);

  const availableMatters = matters.filter(
    (m) => m.clientId === formClient && m.status === "active",
  );

  const resetForm = () => {
    setShowForm(false);
    setEditingId(null);
    setFormClient("");
    setFormMatter("");
    setFormDate(getTodayDate());
    setFormHours("");
    setFormMinutes("");
    setFormDesc("");
    setFormBillable(true);
  };

  const handleSave = () => {
    if (!formClient || !formMatter) return;
    const h = parseInt(formHours) || 0;
    const m = parseInt(formMinutes) || 0;
    const duration = h * 3600 + m * 60;
    if (duration <= 0) return;

    const matter = matters.find((mt) => mt.id === formMatter);
    const client = clients.find((c) => c.id === formClient);
    const rate = getEffectiveRate(matter, client);

    if (editingId) {
      const existing = entries.find((e) => e.id === editingId);
      if (existing) {
        onUpdate({
          ...existing,
          clientId: formClient,
          matterId: formMatter,
          date: formDate,
          description: formDesc,
          duration,
          billingRate: rate,
          billable: formBillable,
        });
      }
    } else {
      const startTime = new Date(`${formDate}T09:00:00`).toISOString();
      const endMs = new Date(startTime).getTime() + duration * 1000;
      onAdd({
        id: generateId(),
        clientId: formClient,
        matterId: formMatter,
        description: formDesc,
        date: formDate,
        startTime,
        endTime: new Date(endMs).toISOString(),
        duration,
        billingRate: rate,
        billable: formBillable,
        status: "completed",
      });
    }
    resetForm();
  };

  const handleEdit = (entry: TimeEntry) => {
    setEditingId(entry.id);
    setFormClient(entry.clientId);
    setFormMatter(entry.matterId);
    setFormDate(entry.date);
    setFormHours(Math.floor(entry.duration / 3600).toString());
    setFormMinutes(Math.floor((entry.duration % 3600) / 60).toString());
    setFormDesc(entry.description);
    setFormBillable(entry.billable);
    setShowForm(true);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-navy-800">
          Time Entries
        </h2>
        {!showForm && (
          <button
            onClick={() => setShowForm(true)}
            className="rounded-lg bg-navy-800 px-4 py-2 text-sm font-medium text-white hover:bg-navy-700 transition-colors"
          >
            + Manual Entry
          </button>
        )}
      </div>

      {/* Manual entry form */}
      {showForm && (
        <div className="bg-white rounded-xl border border-navy-200 shadow-sm p-6">
          <h3 className="text-lg font-semibold text-navy-800 mb-4">
            {editingId ? "Edit Entry" : "Add Manual Entry"}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-navy-700 mb-1">
                Client <span className="text-red-500">*</span>
              </label>
              <select
                value={formClient}
                onChange={(e) => {
                  setFormClient(e.target.value);
                  setFormMatter("");
                }}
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
                Matter <span className="text-red-500">*</span>
              </label>
              <select
                value={formMatter}
                onChange={(e) => setFormMatter(e.target.value)}
                disabled={!formClient}
                className={inputCls}
              >
                <option value="">
                  {formClient ? "Select matter..." : "Select client first"}
                </option>
                {availableMatters.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-navy-700 mb-1">
                Date
              </label>
              <input
                type="date"
                value={formDate}
                onChange={(e) => setFormDate(e.target.value)}
                className={inputCls}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-navy-700 mb-1">
                Duration <span className="text-red-500">*</span>
              </label>
              <div className="flex gap-2">
                <div className="flex-1">
                  <input
                    type="number"
                    value={formHours}
                    onChange={(e) => setFormHours(e.target.value)}
                    placeholder="0"
                    min="0"
                    className={inputCls}
                  />
                  <span className="text-xs text-navy-500">hours</span>
                </div>
                <div className="flex-1">
                  <input
                    type="number"
                    value={formMinutes}
                    onChange={(e) => setFormMinutes(e.target.value)}
                    placeholder="0"
                    min="0"
                    max="59"
                    className={inputCls}
                  />
                  <span className="text-xs text-navy-500">minutes</span>
                </div>
              </div>
            </div>
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-navy-700 mb-1">
                Description
              </label>
              <input
                type="text"
                value={formDesc}
                onChange={(e) => setFormDesc(e.target.value)}
                placeholder="Work performed"
                className={inputCls}
              />
            </div>
          </div>
          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={formBillable}
                onChange={(e) => setFormBillable(e.target.checked)}
                className="w-4 h-4 rounded border-navy-300 text-gold-600 focus:ring-gold-500"
              />
              <span className="text-sm text-navy-700">Billable</span>
            </label>
            <div className="flex gap-2">
              <button
                onClick={handleSave}
                disabled={!formClient || !formMatter}
                className="rounded-lg bg-navy-800 px-4 py-2 text-sm font-medium text-white hover:bg-navy-700 disabled:opacity-50 transition-colors"
              >
                {editingId ? "Save Changes" : "Add Entry"}
              </button>
              <button
                onClick={resetForm}
                className="rounded-lg border border-navy-200 px-4 py-2 text-sm font-medium text-navy-600 hover:bg-navy-50 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Filters */}
      <div className="bg-white rounded-xl border border-navy-200 p-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label className="block text-xs font-medium text-navy-500 mb-1">
              Filter by Client
            </label>
            <select
              value={filterClient}
              onChange={(e) => setFilterClient(e.target.value)}
              className={inputCls}
            >
              <option value="">All Clients</option>
              {clients.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-navy-500 mb-1">
              From
            </label>
            <input
              type="date"
              value={filterDateFrom}
              onChange={(e) => setFilterDateFrom(e.target.value)}
              className={inputCls}
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-navy-500 mb-1">
              To
            </label>
            <input
              type="date"
              value={filterDateTo}
              onChange={(e) => setFilterDateTo(e.target.value)}
              className={inputCls}
            />
          </div>
        </div>
      </div>

      {/* Table */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-xl border border-navy-200 p-12 text-center">
          <svg
            className="mx-auto h-12 w-12 text-navy-300"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <p className="mt-4 text-lg font-medium text-navy-600">
            No time entries yet
          </p>
          <p className="mt-1 text-sm text-navy-400">
            Start the timer or add a manual entry to get started.
          </p>
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-navy-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-navy-50 border-b border-navy-200 text-left">
                  <th className="px-4 py-3 font-medium text-navy-600">Date</th>
                  <th className="px-4 py-3 font-medium text-navy-600">
                    Client
                  </th>
                  <th className="px-4 py-3 font-medium text-navy-600">
                    Matter
                  </th>
                  <th className="px-4 py-3 font-medium text-navy-600">
                    Description
                  </th>
                  <th className="px-4 py-3 font-medium text-navy-600 text-right">
                    Duration
                  </th>
                  <th className="px-4 py-3 font-medium text-navy-600 text-right">
                    Rate
                  </th>
                  <th className="px-4 py-3 font-medium text-navy-600 text-right">
                    Amount
                  </th>
                  <th className="px-4 py-3 font-medium text-navy-600 text-center">
                    Billable
                  </th>
                  <th className="px-4 py-3 font-medium text-navy-600">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-navy-100">
                {filtered.map((entry) => {
                  const client = clients.find(
                    (c) => c.id === entry.clientId,
                  );
                  const matter = matters.find(
                    (m) => m.id === entry.matterId,
                  );
                  const hours = formatHoursDecimal(entry.duration);
                  const amount = hours * entry.billingRate;

                  return (
                    <tr key={entry.id} className="hover:bg-navy-50/50">
                      <td className="px-4 py-3 text-navy-800 whitespace-nowrap">
                        {entry.date}
                      </td>
                      <td className="px-4 py-3 text-navy-800">
                        {client?.name ?? "—"}
                      </td>
                      <td className="px-4 py-3 text-navy-800">
                        {matter?.name ?? "—"}
                      </td>
                      <td className="px-4 py-3 text-navy-600 max-w-[200px] truncate">
                        {entry.description || "—"}
                      </td>
                      <td className="px-4 py-3 text-navy-800 text-right font-mono">
                        {formatDuration(entry.duration)}
                      </td>
                      <td className="px-4 py-3 text-navy-800 text-right">
                        ${entry.billingRate}
                      </td>
                      <td className="px-4 py-3 text-right font-medium text-navy-800">
                        {entry.billable
                          ? formatCurrency(amount)
                          : "—"}
                      </td>
                      <td className="px-4 py-3 text-center">
                        {entry.billable ? (
                          <span className="inline-block w-2 h-2 rounded-full bg-green-500" />
                        ) : (
                          <span className="inline-block w-2 h-2 rounded-full bg-navy-300" />
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex gap-1">
                          <button
                            onClick={() => handleEdit(entry)}
                            className="text-xs text-navy-600 hover:text-gold-600 transition-colors"
                          >
                            Edit
                          </button>
                          <span className="text-navy-300">|</span>
                          <button
                            onClick={() => {
                              if (confirm("Delete this time entry?"))
                                onDelete(entry.id);
                            }}
                            className="text-xs text-red-500 hover:text-red-700 transition-colors"
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <div className="border-t border-navy-200 bg-navy-50 px-4 py-3 text-sm text-navy-600">
            Showing {filtered.length} of {completed.length} entries
          </div>
        </div>
      )}
    </div>
  );
}
