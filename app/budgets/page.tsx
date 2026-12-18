"use client";

import { useState } from "react";
import PageHeader from "../components/PageHeader";
import { formatRupiah } from "../lib/format";

interface BudgetCategory {
  id: string;
  name: string;
  spent: number;
  limit: number;
  barClass: string;
}

const initialBudgets: BudgetCategory[] = [
  {
    id: "food",
    name: "Food & Dining",
    spent: 635000,
    limit: 1200000,
    barClass: "bg-pink-500",
  },
  {
    id: "utilities",
    name: "Utilities & Internet",
    spent: 365000,
    limit: 500000,
    barClass: "bg-purple-500",
  },
  {
    id: "transport",
    name: "Transportation",
    spent: 250000,
    limit: 600000,
    barClass: "bg-pink-400",
  },
  {
    id: "lifestyle",
    name: "Shopping & Lifestyle",
    spent: 0,
    limit: 500000,
    barClass: "bg-purple-400",
  },
];

export default function BudgetsPage() {
  const [budgets, setBudgets] = useState<BudgetCategory[]>(initialBudgets);

  const totalSpent = budgets.reduce((sum, item) => sum + item.spent, 0);
  const totalLimit = budgets.reduce((sum, item) => sum + item.limit, 0);
  const overallPercent = Math.min(
    100,
    Math.round((totalSpent / Math.max(totalLimit, 1)) * 100)
  );

  const adjustLimit = (id: string, delta: number) => {
    setBudgets((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, limit: Math.max(100000, item.limit + delta) }
          : item
      )
    );
  };

  return (
    <section>
      <PageHeader
        title="Budgets"
        subtitle="Set monthly spending limits and monitor your category progress."
      />

      <div className="bg-gradient-to-br from-pink-500 to-purple-500 rounded-2xl p-7 text-white shadow-sm mb-8">
        <div className="flex flex-wrap justify-between items-center gap-4">
          <div>
            <p className="text-pink-100 text-sm font-medium">
              Monthly Budget Utilization
            </p>
            <h3 className="text-3xl font-bold mt-2">
              {formatRupiah(totalSpent)}{" "}
              <span className="text-lg font-normal text-pink-100">
                / {formatRupiah(totalLimit)}
              </span>
            </h3>
          </div>
          <div className="bg-white/20 px-4 py-2 rounded-xl font-semibold">
            {overallPercent}% Used
          </div>
        </div>

        <div className="mt-6 h-3 bg-white/25 rounded-full overflow-hidden">
          <div
            className="h-3 bg-white rounded-full transition-all"
            style={{ width: `${overallPercent}%` }}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {budgets.map((item) => {
          const percent = Math.min(
            100,
            Math.round((item.spent / item.limit) * 100)
          );
          const remaining = Math.max(0, item.limit - item.spent);

          return (
            <div key={item.id} className="bg-white rounded-2xl p-6 shadow-sm">
              <div className="flex justify-between items-start gap-4">
                <div>
                  <h3 className="text-lg font-bold text-gray-800">
                    {item.name}
                  </h3>
                  <p className="text-sm text-gray-400 mt-1">
                    Remaining: {formatRupiah(remaining)}
                  </p>
                </div>
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-pink-100 text-pink-600">
                  {percent}%
                </span>
              </div>

              <div className="mt-5 flex justify-between text-sm mb-2">
                <span className="text-gray-600">
                  Spent: {formatRupiah(item.spent)}
                </span>
                <span className="font-semibold text-purple-600">
                  Limit: {formatRupiah(item.limit)}
                </span>
              </div>

              <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className={`h-3 rounded-full transition-all ${item.barClass}`}
                  style={{ width: `${percent}%` }}
                />
              </div>

              <div className="mt-5 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => adjustLimit(item.id, -100000)}
                  className="px-3 py-1.5 rounded-xl bg-pink-50 text-pink-600 text-xs font-semibold hover:bg-pink-100 cursor-pointer"
                >
                  - Rp 100rb
                </button>
                <button
                  type="button"
                  onClick={() => adjustLimit(item.id, 100000)}
                  className="px-3 py-1.5 rounded-xl bg-purple-50 text-purple-600 text-xs font-semibold hover:bg-purple-100 cursor-pointer"
                >
                  + Rp 100rb
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
