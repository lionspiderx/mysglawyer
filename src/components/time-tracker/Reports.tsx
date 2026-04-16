"use client";

import { useState } from "react";
import type { Client, Matter, TimeEntry } from "@/lib/timetracker";
import {
  formatHoursDecimal,
  formatCurrency,
  formatDuration,
  roundToSixMinutes,
  generateBillingCSV,
  downloadCSV,
  getTodayDate,
} from "@/lib/timetracker";

interface Props {
  entries: TimeEntry[];
  clients: Client[];
  matters: Matter[];
}

const inputCls =
  "w-full rounded-lg border border-navy-200 bg-white px-3 py-2 text-sm text-navy-900 focus:border-gold-500 focus:outline-none focus:ring-2 focus:ring-gold-500/20 transition-colors";

export function Reports({ entries, clients, matters }: Props) {
  const today = getTodayDate();
  const thisMonthStart = today.slice(0, 7) + "-01";

  const [dateFrom, setDateFrom] = useState(thisMonthStart);
  const [dateTo, setDateTo] = useState(today);
  const [filterClient, setFilterClient] = useState("");

  const completed = entries.filter((e) => e.status === "completed");

  // Apply filters
  let filtered = completed;
  if (dateFrom) filtered = filtered.filter((e) => e.date >= dateFrom);
  if (dateTo) filtered = filtered.filter((e) => e.date <= dateTo);
  if (filterClient) filtered = filtered.filter((e) => e.clientId === filterClient);

  // Compute summaries
  const totalSeconds = filtered.reduce((s, e) => s + e.duration, 0);
  const billableEntries = filtered.filter((e) => e.billable);
  const billableSeconds = billableEntries.reduce((s, e) => s + e.duration, 0);
  const totalBillable = billableEntries.reduce(
    (s, e) =>
      s +
      formatHoursDecimal(roundToSixMinutes(e.duration)) * e.billingRate,
    0,
  );

  // Per-client breakdown
  const clientBreakdown = new Map<
    string,
    {
      clientName: string;
      totalSeconds: number;
      billableSeconds: number;
      amount: number;
      entries: number;
    }
  >();

  for (const entry of filtered) {
    const client = clients.find((c) => c.id === entry.clientId);
    const name = client?.name ?? "Unknown";
    const prev = clientBreakdown.get(entry.clientId) ?? {
      clientName: name,
      totalSeconds: 0,
      billableSeconds: 0,
      amount: 0,
      entries: 0,
    };
    prev.totalSeconds += entry.duration;
    prev.entries += 1;
    if (entry.billable) {
      prev.billableSeconds += entry.duration;
      prev.amount +=
        formatHoursDecimal(roundToSixMinutes(entry.duration)) *
        entry.billingRate;
    }
    clientBreakdown.set(entry.clientId, prev);
  }

  // Per-matter breakdown (for expanded client)
  const [expandedReportClient, setExpandedReportClient] = useState<
    string | null
  >(null);

  const getMatterBreakdown = (clientId: string) => {
    const clientEntries = filtered.filter((e) => e.clientId === clientId);
    const matterMap = new Map<
      string,
      {
        matterName: string;
        totalSeconds: number;
        billableSeconds: number;
        amount: number;
        entries: number;
      }
    >();
    for (const entry of clientEntries) {
      const matter = matters.find((m) => m.id === entry.matterId);
      const name = matter?.name ?? "Unknown";
      const prev = matterMap.get(entry.matterId) ?? {
        matterName: name,
        totalSeconds: 0,
        billableSeconds: 0,
        amount: 0,
        entries: 0,
      };
      prev.totalSeconds += entry.duration;
      prev.entries += 1;
      if (entry.billable) {
        prev.billableSeconds += entry.duration;
        prev.amount +=
          formatHoursDecimal(roundToSixMinutes(entry.duration)) *
          entry.billingRate;
      }
      matterMap.set(entry.matterId, prev);
    }
    return Array.from(matterMap.values());
  };

  const handleExport = () => {
    const csv = generateBillingCSV(
      filterClient ? entries.filter((e) => e.clientId === filterClient) : entries,
      clients,
      matters,
      dateFrom || undefined,
      dateTo || undefined,
    );
    const from = dateFrom || "all";
    const to = dateTo || "all";
    downloadCSV(csv, `timesheet_${from}_to_${to}.csv`);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <h2 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-navy-800">
          Reports &amp; Export
        </h2>
        <button
          onClick={handleExport}
          disabled={filtered.length === 0}
          className="rounded-lg bg-green-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center gap-2"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
            />
          </svg>
          Export CSV
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl border border-navy-200 p-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label className="block text-xs font-medium text-navy-500 mb-1">
              Client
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
              value={dateFrom}
              onChange={(e) => setDateFrom(e.target.value)}
              className={inputCls}
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-navy-500 mb-1">
              To
            </label>
            <input
              type="date"
              value={dateTo}
              onChange={(e) => setDateTo(e.target.value)}
              className={inputCls}
            />
          </div>
        </div>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl border border-navy-200 p-5">
          <p className="text-xs font-medium text-navy-500 uppercase tracking-wide">
            Total Entries
          </p>
          <p className="mt-2 text-3xl font-bold text-navy-800">
            {filtered.length}
          </p>
        </div>
        <div className="bg-white rounded-xl border border-navy-200 p-5">
          <p className="text-xs font-medium text-navy-500 uppercase tracking-wide">
            Total Hours
          </p>
          <p className="mt-2 text-3xl font-bold text-navy-800 font-mono tabular-nums">
            {formatDuration(totalSeconds)}
          </p>
          <p className="text-xs text-navy-500">
            {formatHoursDecimal(totalSeconds)} hrs
          </p>
        </div>
        <div className="bg-white rounded-xl border border-navy-200 p-5">
          <p className="text-xs font-medium text-navy-500 uppercase tracking-wide">
            Billable Hours
          </p>
          <p className="mt-2 text-3xl font-bold text-navy-800 font-mono tabular-nums">
            {formatDuration(billableSeconds)}
          </p>
          <p className="text-xs text-navy-500">
            {formatHoursDecimal(billableSeconds)} hrs
          </p>
        </div>
        <div className="bg-white rounded-xl border border-navy-200 p-5 bg-gradient-to-br from-white to-gold-50">
          <p className="text-xs font-medium text-navy-500 uppercase tracking-wide">
            Total Billable
          </p>
          <p className="mt-2 text-3xl font-bold text-gold-600">
            {formatCurrency(totalBillable)}
          </p>
          <p className="text-xs text-navy-500">
            Rounded to 6-min increments
          </p>
        </div>
      </div>

      {/* Client breakdown */}
      {clientBreakdown.size > 0 && (
        <div className="bg-white rounded-xl border border-navy-200 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-navy-200">
            <h3 className="font-[family-name:var(--font-heading)] text-lg font-bold text-navy-800">
              Client Breakdown
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-navy-50 border-b border-navy-200 text-left">
                  <th className="px-6 py-3 font-medium text-navy-600">
                    Client
                  </th>
                  <th className="px-6 py-3 font-medium text-navy-600 text-right">
                    Entries
                  </th>
                  <th className="px-6 py-3 font-medium text-navy-600 text-right">
                    Total Hours
                  </th>
                  <th className="px-6 py-3 font-medium text-navy-600 text-right">
                    Billable Hours
                  </th>
                  <th className="px-6 py-3 font-medium text-navy-600 text-right">
                    Billable Amount
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-navy-100">
                {Array.from(clientBreakdown.entries()).map(
                  ([clientId, data]) => (
                    <>
                      <tr
                        key={clientId}
                        className="hover:bg-navy-50/50 cursor-pointer"
                        onClick={() =>
                          setExpandedReportClient(
                            expandedReportClient === clientId
                              ? null
                              : clientId,
                          )
                        }
                      >
                        <td className="px-6 py-3 font-medium text-navy-800 flex items-center gap-2">
                          <svg
                            className={`w-4 h-4 text-navy-400 transition-transform ${expandedReportClient === clientId ? "rotate-90" : ""}`}
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M9 5l7 7-7 7"
                            />
                          </svg>
                          {data.clientName}
                        </td>
                        <td className="px-6 py-3 text-navy-800 text-right">
                          {data.entries}
                        </td>
                        <td className="px-6 py-3 text-navy-800 text-right font-mono">
                          {formatHoursDecimal(data.totalSeconds)}
                        </td>
                        <td className="px-6 py-3 text-navy-800 text-right font-mono">
                          {formatHoursDecimal(data.billableSeconds)}
                        </td>
                        <td className="px-6 py-3 text-right font-semibold text-gold-600">
                          {formatCurrency(data.amount)}
                        </td>
                      </tr>
                      {expandedReportClient === clientId &&
                        getMatterBreakdown(clientId).map((md) => (
                          <tr
                            key={`${clientId}-${md.matterName}`}
                            className="bg-navy-50/30"
                          >
                            <td className="px-6 py-2 text-navy-600 pl-12">
                              {md.matterName}
                            </td>
                            <td className="px-6 py-2 text-navy-600 text-right">
                              {md.entries}
                            </td>
                            <td className="px-6 py-2 text-navy-600 text-right font-mono">
                              {formatHoursDecimal(md.totalSeconds)}
                            </td>
                            <td className="px-6 py-2 text-navy-600 text-right font-mono">
                              {formatHoursDecimal(md.billableSeconds)}
                            </td>
                            <td className="px-6 py-2 text-right text-navy-600">
                              {formatCurrency(md.amount)}
                            </td>
                          </tr>
                        ))}
                    </>
                  ),
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Export info */}
      <div className="bg-navy-50 rounded-xl border border-navy-200 p-6">
        <h3 className="font-semibold text-navy-800 mb-2">
          About CSV Export
        </h3>
        <ul className="text-sm text-navy-600 space-y-1.5">
          <li>
            The exported CSV includes all completed entries within the selected
            date range.
          </li>
          <li>
            Durations are rounded up to the nearest 6-minute increment (standard
            legal billing).
          </li>
          <li>
            The file includes a summary section with per-client totals at the
            bottom.
          </li>
          <li>
            Open the CSV in Excel, Google Sheets, or any spreadsheet app for
            further processing.
          </li>
        </ul>
      </div>
    </div>
  );
}
