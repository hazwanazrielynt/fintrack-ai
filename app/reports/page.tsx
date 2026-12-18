"use client";

import { useState } from "react";
import PageHeader from "../components/PageHeader";
import { formatRupiah } from "../lib/format";

const monthlyData = [
  { month: "Jul", income: 4800000, expense: 1900000 },
  { month: "Aug", income: 4800000, expense: 1650000 },
  { month: "Sep", income: 5000000, expense: 2100000 },
  { month: "Oct", income: 5000000, expense: 1550000 },
  { month: "Nov", income: 5200000, expense: 1400000 },
  { month: "Dec", income: 5000000, expense: 1250000 },
];

const categoryBreakdown = [
  { name: "Food & Dining", amount: 635000, share: 51, color: "bg-pink-500" },
  { name: "Utilities & Internet", amount: 365000, share: 29, color: "bg-purple-500" },
  { name: "Transportation", amount: 250000, share: 20, color: "bg-pink-300" },
];

export default function ReportsPage() {
  const [period, setPeriod] = useState<"month" | "quarter" | "year">("month");

  const periodMultiplier = period === "month" ? 1 : period === "quarter" ? 3 : 6;
  const totalIncome = 5000000 * periodMultiplier;
  const totalExpense =
    period === "month"
      ? 1250000
      : period === "quarter"
        ? 4200000
        : 9850000;
  const netSavings = totalIncome - totalExpense;
  const savingsRate = Math.round((netSavings / totalIncome) * 100);

  return (
    <section>
      <PageHeader
        title="Reports"
        subtitle="Analyze your monthly cash flow, savings rate, and spending trends."
      />

      <div className="flex gap-2 mb-6">
        {(
          [
            { key: "month", label: "This Month" },
            { key: "quarter", label: "Last 3 Months" },
            { key: "year", label: "6-Month Summary" },
          ] as const
        ).map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setPeriod(tab.key)}
            className={
              period === tab.key
                ? "px-4 py-2 rounded-xl bg-pink-100 text-pink-600 font-semibold text-sm cursor-pointer"
                : "px-4 py-2 rounded-xl bg-white text-gray-600 hover:bg-pink-50 text-sm shadow-sm cursor-pointer"
            }
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-2xl shadow-sm">
          <p className="text-gray-500">Net Cash Flow</p>
          <h3 className="text-2xl font-bold mt-3 text-green-500">
            +{formatRupiah(netSavings)}
          </h3>
          <p className="text-sm text-gray-400 mt-3">Income minus expenses</p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm">
          <p className="text-gray-500">Savings Rate</p>
          <h3 className="text-2xl font-bold mt-3 text-purple-600">
            {savingsRate}%
          </h3>
          <p className="text-sm text-gray-400 mt-3">Healthy financial buffer</p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm">
          <p className="text-gray-500">Top Expense Category</p>
          <h3 className="text-2xl font-bold mt-3 text-pink-600">
            Food &amp; Dining
          </h3>
          <p className="text-sm text-gray-400 mt-3">51% of monthly spending</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl p-7 shadow-sm">
          <h3 className="text-xl font-bold">Income vs Expenses Trend</h3>
          <p className="text-gray-400 mt-2">
            6-month comparison across recent periods.
          </p>

          <div className="mt-8 space-y-4">
            {monthlyData.map((row) => {
              const incomePct = Math.round((row.income / 5500000) * 100);
              const expensePct = Math.round((row.expense / 5500000) * 100);
              return (
                <div key={row.month} className="space-y-1.5">
                  <div className="flex justify-between text-xs font-medium text-gray-600">
                    <span>{row.month} 2026</span>
                    <span>
                      {formatRupiah(row.income)} / {formatRupiah(row.expense)}
                    </span>
                  </div>
                  <div className="space-y-1">
                    <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className="h-2.5 bg-purple-500 rounded-full"
                        style={{ width: `${incomePct}%` }}
                      />
                    </div>
                    <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className="h-2.5 bg-pink-400 rounded-full"
                        style={{ width: `${expensePct}%` }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-white rounded-2xl p-7 shadow-sm">
          <h3 className="text-xl font-bold">Expense Breakdown</h3>
          <p className="text-gray-400 mt-2">
            Distribution of expenses by category.
          </p>

          <div className="mt-8 space-y-6">
            {categoryBreakdown.map((cat) => (
              <div key={cat.name}>
                <div className="flex justify-between text-sm mb-2">
                  <span className="font-medium text-gray-700">{cat.name}</span>
                  <span className="font-semibold text-gray-800">
                    {formatRupiah(cat.amount)} ({cat.share}%)
                  </span>
                </div>
                <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className={`h-3 rounded-full ${cat.color}`}
                    style={{ width: `${cat.share}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
