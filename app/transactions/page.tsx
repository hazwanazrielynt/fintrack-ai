"use client";

import { useRef, useState } from "react";
import PageHeader from "../components/PageHeader";
import { formatRupiah } from "../lib/format";

interface Transaction {
  id: number;
  title: string;
  category: string;
  date: string;
  type: "income" | "expense";
  amount: number;
}

const initialTransactions: Transaction[] = [
  {
    id: 1,
    title: "Monthly Salary",
    category: "Salary",
    date: "01 Dec 2026",
    type: "income",
    amount: 5000000,
  },
  {
    id: 2,
    title: "Supermarket Groceries",
    category: "Food & Dining",
    date: "02 Dec 2026",
    type: "expense",
    amount: 450000,
  },
  {
    id: 3,
    title: "Fiber Internet & Electricity",
    category: "Utilities",
    date: "02 Dec 2026",
    type: "expense",
    amount: 365000,
  },
  {
    id: 4,
    title: "Commuter & Ride Hailing",
    category: "Transport",
    date: "03 Dec 2026",
    type: "expense",
    amount: 250000,
  },
  {
    id: 5,
    title: "Coffee & Lunch",
    category: "Food & Dining",
    date: "03 Dec 2026",
    type: "expense",
    amount: 185000,
  },
];

export default function TransactionsPage() {
  const [transactions, setTransactions] =
    useState<Transaction[]>(initialTransactions);
  const [filter, setFilter] = useState<"all" | "income" | "expense">("all");
  const [search, setSearch] = useState("");
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Food & Dining");
  const [type, setType] = useState<"income" | "expense">("expense");
  const [amount, setAmount] = useState("");
  const nextIdRef = useRef(6);

  const filtered = transactions.filter((tx) => {
    const matchesFilter = filter === "all" || tx.type === filter;
    const matchesSearch =
      tx.title.toLowerCase().includes(search.toLowerCase()) ||
      tx.category.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const totalIncome = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpense = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const handleAddTransaction = (e: React.FormEvent) => {
    e.preventDefault();
    const numericAmount = Number(amount);
    if (!title.trim() || !Number.isFinite(numericAmount) || numericAmount <= 0) {
      return;
    }

    const newTx: Transaction = {
      id: nextIdRef.current++,
      title: title.trim(),
      category,
      date: "Today",
      type,
      amount: numericAmount,
    };

    setTransactions((prev) => [newTx, ...prev]);
    setTitle("");
    setAmount("");
  };

  return (
    <section>
      <PageHeader
        title="Transactions"
        subtitle="Track and filter your recent income and expenses."
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-2xl shadow-sm">
          <p className="text-gray-500">Total Transactions</p>
          <h3 className="text-2xl font-bold mt-3 text-purple-600">
            {transactions.length} Records
          </h3>
          <p className="text-sm text-gray-400 mt-3">Current month activity</p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm">
          <p className="text-gray-500">Recorded Income</p>
          <h3 className="text-2xl font-bold mt-3 text-green-500">
            {formatRupiah(totalIncome)}
          </h3>
          <p className="text-sm text-gray-400 mt-3">Inflows this period</p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm">
          <p className="text-gray-500">Recorded Expenses</p>
          <h3 className="text-2xl font-bold mt-3 text-pink-600">
            {formatRupiah(totalExpense)}
          </h3>
          <p className="text-sm text-gray-400 mt-3">Outflows this period</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-sm mb-8">
        <h3 className="text-lg font-bold mb-4">Quick Add Transaction</h3>
        <form
          onSubmit={handleAddTransaction}
          className="grid grid-cols-1 md:grid-cols-5 gap-4"
        >
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Description (e.g. Dinner)"
            className="border border-pink-100 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-pink-400"
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="border border-pink-100 rounded-xl px-4 py-3 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-pink-400"
          >
            <option value="Food & Dining">Food &amp; Dining</option>
            <option value="Transport">Transport</option>
            <option value="Utilities">Utilities</option>
            <option value="Shopping">Shopping</option>
            <option value="Salary">Salary</option>
          </select>
          <select
            value={type}
            onChange={(e) => setType(e.target.value as "income" | "expense")}
            className="border border-pink-100 rounded-xl px-4 py-3 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-pink-400"
          >
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>
          <input
            type="number"
            min="1"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Amount (IDR)"
            className="border border-pink-100 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-pink-400"
          />
          <button
            type="submit"
            className="bg-gradient-to-r from-pink-500 to-purple-500 text-white font-semibold rounded-xl px-5 py-3 hover:opacity-95 transition-opacity cursor-pointer"
          >
            + Add
          </button>
        </form>
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div className="flex gap-2">
            {(["all", "income", "expense"] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={
                  filter === tab
                    ? "px-4 py-2 rounded-xl bg-pink-100 text-pink-600 font-semibold text-sm capitalize cursor-pointer"
                    : "px-4 py-2 rounded-xl text-gray-600 hover:bg-pink-50 text-sm capitalize cursor-pointer"
                }
              >
                {tab}
              </button>
            ))}
          </div>

          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search transactions..."
            className="border border-pink-100 rounded-xl px-4 py-2.5 text-sm w-full sm:w-64 focus:outline-none focus:ring-2 focus:ring-pink-400"
          />
        </div>

        <div className="divide-y divide-pink-50">
          {filtered.length === 0 ? (
            <p className="py-8 text-center text-gray-400">
              No matching transactions found.
            </p>
          ) : (
            filtered.map((tx) => (
              <div
                key={tx.id}
                className="py-4 flex flex-wrap items-center justify-between gap-4"
              >
                <div>
                  <p className="font-semibold text-gray-800">{tx.title}</p>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="text-xs px-2.5 py-1 rounded-full bg-purple-50 text-purple-600 font-medium">
                      {tx.category}
                    </span>
                    <span className="text-xs text-gray-400">{tx.date}</span>
                  </div>
                </div>

                <p
                  className={
                    tx.type === "income"
                      ? "font-bold text-green-500"
                      : "font-bold text-pink-600"
                  }
                >
                  {tx.type === "income" ? "+" : "-"}{" "}
                  {formatRupiah(tx.amount)}
                </p>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
