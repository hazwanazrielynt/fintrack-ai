"use client";

import Link from "next/link";
import { useState } from "react";
import PageHeader from "./components/PageHeader";
import { formatRupiah } from "./lib/format";

export default function Home() {
  const [balance] = useState(5250000);

  return (
    <section>
      <PageHeader
        title="Dashboard"
        subtitle="Welcome back! Here is your financial overview."
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm">
          <p className="text-gray-500">Total Balance</p>
          <h3 className="text-2xl font-bold mt-3">{formatRupiah(balance)}</h3>
          <p className="text-green-500 text-sm mt-3">Your available balance</p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm">
          <p className="text-gray-500">Total Income</p>
          <h3 className="text-2xl font-bold mt-3 text-green-500">
            Rp 5.000.000
          </h3>
          <p className="text-sm text-gray-400 mt-3">Monthly income</p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm">
          <p className="text-gray-500">Total Expenses</p>
          <h3 className="text-2xl font-bold mt-3 text-red-400">
            Rp 1.250.000
          </h3>
          <p className="text-sm text-gray-400 mt-3">Monthly expenses</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
        <div className="bg-white rounded-2xl p-7 shadow-sm">
          <h3 className="text-xl font-bold">Financial Overview</h3>
          <p className="text-gray-400 mt-2">
            Your financial summary for this month.
          </p>

          <div className="mt-8 space-y-5">
            <div>
              <div className="flex justify-between mb-2">
                <span>Income</span>
                <span className="text-green-500">Rp 5.000.000</span>
              </div>
              <div className="h-3 bg-gray-100 rounded-full">
                <div className="h-3 w-full bg-green-400 rounded-full" />
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <span>Expenses</span>
                <span className="text-red-400">Rp 1.250.000</span>
              </div>
              <div className="h-3 bg-gray-100 rounded-full">
                <div className="h-3 w-1/4 bg-pink-400 rounded-full" />
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-pink-500 to-purple-500 rounded-2xl p-7 text-white shadow-sm">
          <h3 className="text-xl font-bold">✨ FinTrack AI Assistant</h3>
          <p className="mt-4 text-pink-50">
            Let AI help you understand your financial habits and manage your
            money better.
          </p>

          <Link
            href="/assistant"
            className="inline-block mt-8 bg-white text-pink-600 px-6 py-3 rounded-xl font-semibold hover:bg-pink-50 transition-colors"
          >
            Explore AI Assistant
          </Link>
        </div>
      </div>
    </section>
  );
}
