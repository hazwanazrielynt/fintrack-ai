"use client";

import { useState } from "react";
import PageHeader from "../components/PageHeader";

export default function SettingsPage() {
  const [fullName, setFullName] = useState("FinTrack User");
  const [email, setEmail] = useState("user@fintrack.ai");
  const [currency, setCurrency] = useState("IDR");
  const [budgetAlerts, setBudgetAlerts] = useState(true);
  const [aiRecommendations, setAiRecommendations] = useState(true);
  const [weeklyDigest, setWeeklyDigest] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
  };

  return (
    <section>
      <PageHeader
        title="Settings"
        subtitle="Manage your profile, currency preferences, and notifications."
      />

      {saved && (
        <div className="mb-6 rounded-2xl bg-pink-100 border border-pink-200 px-5 py-4 text-pink-700 font-medium text-sm">
          Settings saved successfully!
        </div>
      )}

      <form onSubmit={handleSave} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl p-7 shadow-sm space-y-5">
          <h3 className="text-xl font-bold">Profile &amp; Currency</h3>

          <div>
            <label className="block text-sm font-medium text-gray-600 mb-2">
              Full Name
            </label>
            <input
              type="text"
              value={fullName}
              onChange={(e) => {
                setFullName(e.target.value);
                setSaved(false);
              }}
              className="w-full border border-pink-100 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-pink-400"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-600 mb-2">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setSaved(false);
              }}
              className="w-full border border-pink-100 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-pink-400"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-600 mb-2">
              Primary Currency
            </label>
            <select
              value={currency}
              onChange={(e) => {
                setCurrency(e.target.value);
                setSaved(false);
              }}
              className="w-full border border-pink-100 rounded-xl px-4 py-3 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-pink-400"
            >
              <option value="IDR">Indonesian Rupiah (IDR)</option>
              <option value="USD">US Dollar (USD)</option>
              <option value="SGD">Singapore Dollar (SGD)</option>
            </select>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-7 shadow-sm flex flex-col justify-between">
          <div className="space-y-5">
            <h3 className="text-xl font-bold">Smart Notifications</h3>

            <label className="flex items-center justify-between p-4 rounded-xl bg-[#fff7fb] cursor-pointer">
              <div>
                <p className="font-semibold text-gray-800">Budget Alerts</p>
                <p className="text-xs text-gray-500 mt-0.5">
                  Notify when category spending reaches 80%
                </p>
              </div>
              <input
                type="checkbox"
                checked={budgetAlerts}
                onChange={(e) => {
                  setBudgetAlerts(e.target.checked);
                  setSaved(false);
                }}
                className="h-5 w-5 accent-pink-500"
              />
            </label>

            <label className="flex items-center justify-between p-4 rounded-xl bg-[#fff7fb] cursor-pointer">
              <div>
                <p className="font-semibold text-gray-800">
                  AI Recommendations
                </p>
                <p className="text-xs text-gray-500 mt-0.5">
                  Receive personalized FinTrack AI insights
                </p>
              </div>
              <input
                type="checkbox"
                checked={aiRecommendations}
                onChange={(e) => {
                  setAiRecommendations(e.target.checked);
                  setSaved(false);
                }}
                className="h-5 w-5 accent-purple-500"
              />
            </label>

            <label className="flex items-center justify-between p-4 rounded-xl bg-[#fff7fb] cursor-pointer">
              <div>
                <p className="font-semibold text-gray-800">Weekly Digest</p>
                <p className="text-xs text-gray-500 mt-0.5">
                  Summary of income and expenses every Monday
                </p>
              </div>
              <input
                type="checkbox"
                checked={weeklyDigest}
                onChange={(e) => {
                  setWeeklyDigest(e.target.checked);
                  setSaved(false);
                }}
                className="h-5 w-5 accent-pink-500"
              />
            </label>
          </div>

          <button
            type="submit"
            className="mt-6 w-full bg-gradient-to-r from-pink-500 to-purple-500 text-white py-3 rounded-xl font-semibold hover:opacity-95 transition-opacity cursor-pointer"
          >
            Save Preferences
          </button>
        </div>
      </form>
    </section>
  );
}
