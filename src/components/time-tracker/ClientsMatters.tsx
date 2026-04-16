"use client";

import { useState } from "react";
import type { Client, Matter } from "@/lib/timetracker";
import { generateId } from "@/lib/timetracker";

interface Props {
  clients: Client[];
  matters: Matter[];
  onAddClient: (client: Client) => void;
  onUpdateClient: (client: Client) => void;
  onDeleteClient: (id: string) => void;
  onAddMatter: (matter: Matter) => void;
  onUpdateMatter: (matter: Matter) => void;
  onDeleteMatter: (id: string) => void;
}

const inputCls =
  "w-full rounded-lg border border-navy-200 bg-white px-3 py-2 text-sm text-navy-900 focus:border-gold-500 focus:outline-none focus:ring-2 focus:ring-gold-500/20 transition-colors";
const btnPrimary =
  "rounded-lg bg-navy-800 px-4 py-2 text-sm font-medium text-white hover:bg-navy-700 transition-colors";
const btnDanger =
  "rounded-lg bg-red-50 px-3 py-1.5 text-xs font-medium text-red-600 hover:bg-red-100 transition-colors";
const btnSecondary =
  "rounded-lg border border-navy-200 px-3 py-1.5 text-xs font-medium text-navy-600 hover:bg-navy-50 transition-colors";

export function ClientsMatters({
  clients,
  matters,
  onAddClient,
  onUpdateClient,
  onDeleteClient,
  onAddMatter,
  onUpdateMatter,
  onDeleteMatter,
}: Props) {
  const [showClientForm, setShowClientForm] = useState(false);
  const [editingClient, setEditingClient] = useState<Client | null>(null);
  const [clientName, setClientName] = useState("");
  const [clientEmail, setClientEmail] = useState("");
  const [clientRate, setClientRate] = useState("350");

  const [addingMatterFor, setAddingMatterFor] = useState<string | null>(null);
  const [matterName, setMatterName] = useState("");
  const [matterDesc, setMatterDesc] = useState("");
  const [matterRate, setMatterRate] = useState("");

  const [expandedClient, setExpandedClient] = useState<string | null>(null);

  const resetClientForm = () => {
    setShowClientForm(false);
    setEditingClient(null);
    setClientName("");
    setClientEmail("");
    setClientRate("350");
  };

  const resetMatterForm = () => {
    setAddingMatterFor(null);
    setMatterName("");
    setMatterDesc("");
    setMatterRate("");
  };

  const handleSaveClient = () => {
    const name = clientName.trim();
    if (!name) return;
    const rate = parseFloat(clientRate) || 0;

    if (editingClient) {
      onUpdateClient({
        ...editingClient,
        name,
        email: clientEmail.trim(),
        defaultRate: rate,
      });
    } else {
      onAddClient({
        id: generateId(),
        name,
        email: clientEmail.trim(),
        defaultRate: rate,
        createdAt: new Date().toISOString(),
      });
    }
    resetClientForm();
  };

  const handleEditClient = (client: Client) => {
    setEditingClient(client);
    setClientName(client.name);
    setClientEmail(client.email);
    setClientRate(client.defaultRate.toString());
    setShowClientForm(true);
  };

  const handleSaveMatter = (clientId: string) => {
    const name = matterName.trim();
    if (!name) return;
    const rate = matterRate.trim() ? parseFloat(matterRate) : null;

    onAddMatter({
      id: generateId(),
      clientId,
      name,
      description: matterDesc.trim(),
      rateOverride: rate,
      status: "active",
      createdAt: new Date().toISOString(),
    });
    resetMatterForm();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-navy-800">
          Clients &amp; Matters
        </h2>
        {!showClientForm && (
          <button onClick={() => setShowClientForm(true)} className={btnPrimary}>
            + Add Client
          </button>
        )}
      </div>

      {/* Add / Edit Client Form */}
      {showClientForm && (
        <div className="bg-white rounded-xl border border-navy-200 shadow-sm p-6">
          <h3 className="text-lg font-semibold text-navy-800 mb-4">
            {editingClient ? "Edit Client" : "New Client"}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-navy-700 mb-1">
                Client Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                placeholder="e.g. Acme Pte Ltd"
                className={inputCls}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-navy-700 mb-1">
                Email
              </label>
              <input
                type="email"
                value={clientEmail}
                onChange={(e) => setClientEmail(e.target.value)}
                placeholder="client@example.com"
                className={inputCls}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-navy-700 mb-1">
                Default Rate (SGD/hr)
              </label>
              <input
                type="number"
                value={clientRate}
                onChange={(e) => setClientRate(e.target.value)}
                min="0"
                step="10"
                className={inputCls}
              />
            </div>
          </div>
          <div className="flex gap-2">
            <button onClick={handleSaveClient} className={btnPrimary}>
              {editingClient ? "Save Changes" : "Add Client"}
            </button>
            <button
              onClick={resetClientForm}
              className="rounded-lg border border-navy-200 px-4 py-2 text-sm font-medium text-navy-600 hover:bg-navy-50 transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Client List */}
      {clients.length === 0 && !showClientForm ? (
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
              d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"
            />
          </svg>
          <p className="mt-4 text-lg font-medium text-navy-600">
            No clients yet
          </p>
          <p className="mt-1 text-sm text-navy-400">
            Add your first client to start tracking billable time.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {clients.map((client) => {
            const clientMatters = matters.filter(
              (m) => m.clientId === client.id,
            );
            const isExpanded = expandedClient === client.id;

            return (
              <div
                key={client.id}
                className="bg-white rounded-xl border border-navy-200 shadow-sm overflow-hidden"
              >
                {/* Client header */}
                <div
                  className="flex items-center justify-between p-4 cursor-pointer hover:bg-navy-50 transition-colors"
                  onClick={() =>
                    setExpandedClient(isExpanded ? null : client.id)
                  }
                >
                  <div className="flex items-center gap-3">
                    <svg
                      className={`w-5 h-5 text-navy-400 transition-transform ${isExpanded ? "rotate-90" : ""}`}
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
                    <div>
                      <p className="font-semibold text-navy-800">
                        {client.name}
                      </p>
                      <p className="text-xs text-navy-500">
                        {client.email && `${client.email} · `}
                        Default rate: ${client.defaultRate}/hr ·{" "}
                        {clientMatters.length} matter
                        {clientMatters.length !== 1 ? "s" : ""}
                      </p>
                    </div>
                  </div>
                  <div
                    className="flex gap-2"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <button
                      onClick={() => handleEditClient(client)}
                      className={btnSecondary}
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => {
                        if (
                          confirm(
                            `Delete "${client.name}" and all their matters?`,
                          )
                        ) {
                          clientMatters.forEach((m) => onDeleteMatter(m.id));
                          onDeleteClient(client.id);
                        }
                      }}
                      className={btnDanger}
                    >
                      Delete
                    </button>
                  </div>
                </div>

                {/* Expanded: matters */}
                {isExpanded && (
                  <div className="border-t border-navy-100 bg-navy-50/50 p-4">
                    {clientMatters.length === 0 ? (
                      <p className="text-sm text-navy-500 mb-3">
                        No matters yet for this client.
                      </p>
                    ) : (
                      <div className="space-y-2 mb-4">
                        {clientMatters.map((matter) => (
                          <div
                            key={matter.id}
                            className="flex items-center justify-between bg-white rounded-lg border border-navy-200 px-4 py-2.5"
                          >
                            <div>
                              <p className="text-sm font-medium text-navy-800">
                                {matter.name}
                                <span
                                  className={`ml-2 inline-block text-xs px-2 py-0.5 rounded-full ${
                                    matter.status === "active"
                                      ? "bg-green-100 text-green-700"
                                      : "bg-navy-100 text-navy-500"
                                  }`}
                                >
                                  {matter.status}
                                </span>
                              </p>
                              {matter.description && (
                                <p className="text-xs text-navy-500">
                                  {matter.description}
                                </p>
                              )}
                              <p className="text-xs text-navy-400">
                                Rate:{" "}
                                {matter.rateOverride !== null
                                  ? `$${matter.rateOverride}/hr (custom)`
                                  : `$${client.defaultRate}/hr (client default)`}
                              </p>
                            </div>
                            <div className="flex gap-2">
                              <button
                                onClick={() =>
                                  onUpdateMatter({
                                    ...matter,
                                    status:
                                      matter.status === "active"
                                        ? "closed"
                                        : "active",
                                  })
                                }
                                className={btnSecondary}
                              >
                                {matter.status === "active"
                                  ? "Close"
                                  : "Reopen"}
                              </button>
                              <button
                                onClick={() => {
                                  if (
                                    confirm(`Delete matter "${matter.name}"?`)
                                  )
                                    onDeleteMatter(matter.id);
                                }}
                                className={btnDanger}
                              >
                                Delete
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Add matter form */}
                    {addingMatterFor === client.id ? (
                      <div className="bg-white rounded-lg border border-navy-200 p-4">
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-3">
                          <div>
                            <label className="block text-xs font-medium text-navy-700 mb-1">
                              Matter Name <span className="text-red-500">*</span>
                            </label>
                            <input
                              type="text"
                              value={matterName}
                              onChange={(e) => setMatterName(e.target.value)}
                              placeholder="e.g. Contract Review"
                              className={inputCls}
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-medium text-navy-700 mb-1">
                              Description
                            </label>
                            <input
                              type="text"
                              value={matterDesc}
                              onChange={(e) => setMatterDesc(e.target.value)}
                              placeholder="Optional description"
                              className={inputCls}
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-medium text-navy-700 mb-1">
                              Rate Override (SGD/hr)
                            </label>
                            <input
                              type="number"
                              value={matterRate}
                              onChange={(e) => setMatterRate(e.target.value)}
                              placeholder={`${client.defaultRate} (default)`}
                              min="0"
                              step="10"
                              className={inputCls}
                            />
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleSaveMatter(client.id)}
                            className={btnPrimary}
                          >
                            Add Matter
                          </button>
                          <button onClick={resetMatterForm} className={btnSecondary}>
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      <button
                        onClick={() => setAddingMatterFor(client.id)}
                        className="text-sm font-medium text-gold-600 hover:text-gold-700 transition-colors"
                      >
                        + Add Matter
                      </button>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
