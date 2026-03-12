import Card from "../components/Card";
import React, { useEffect, useState } from "react";
import { getDashboard, getActivities } from "../services/api";

export default function Dashboard() {
  const [stats, setStats] = useState({});
  const [activities, setActivities] = useState([]);
  const [aiInsights, setAiInsights] = useState({});

  useEffect(() => {
    const loadData = async () => {
      const dashboardData = await getDashboard();
      const activityData = await getActivities();

      setStats(dashboardData);
      setActivities(activityData);
    };

    loadData();

    const interval = setInterval(() => {
      loadData();
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    getDashboard().then((data) => {
      setStats(data);
      setAiInsights(data.aiInsights || {});
    });

    getActivities().then((data) => setActivities(data));
  }, []);

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6">AI Systems Overview</h1>

      {/* Stats Section */}
      <div className="grid grid-cols-4 gap-6 mb-10">
        <div className="bg-white p-5 rounded-xl shadow">
          <p className="text-gray-500 text-sm">Total Products</p>
          <h2 className="text-3xl font-bold mt-2">{stats.totalProducts}</h2>
        </div>

        <div className="bg-white p-5 rounded-xl shadow">
          <p className="text-gray-500 text-sm">Active Proposals</p>
          <h2 className="text-3xl font-bold mt-2">{stats.activeProposals}</h2>
        </div>

        <div className="bg-white p-5 rounded-xl shadow">
          <p className="text-gray-500 text-sm">Plastic Saved</p>
          <h2 className="text-3xl font-bold mt-2">{stats.plasticSaved}</h2>
        </div>

        <div className="bg-white p-5 rounded-xl shadow">
          <p className="text-gray-500 text-sm">Carbon Avoided</p>
          <h2 className="text-3xl font-bold mt-2">{stats.carbonAvoided}</h2>
        </div>
      </div>

      <div className="bg-white p-6 rounded-xl shadow mt-6">
        <h2 className="font-semibold text-lg mb-4">
          AI Sustainability Insights
        </h2>

        <p className="text-sm text-gray-700 mb-2">🤖 {aiInsights.aiSummary}</p>

        <p className="text-sm text-yellow-600 mb-2">⚠ {aiInsights.riskAlert}</p>

        <p className="text-sm text-green-600">
          🚀 {aiInsights.growthSuggestion}
        </p>
      </div>

      {/* AI Modules */}
      <div className="grid grid-cols-3 gap-6 mb-10">
        <Card
          title="AI Auto-Category & Tag Generator"
          description="Auto assign product categories and SEO tags."
        />

        <Card
          title="AI B2B Proposal Generator"
          description="Create sustainable product proposals."
        />

        <Card
          title="AI Impact Reporting"
          description="Estimate plastic saved and carbon avoided."
        />
      </div>

      {/* AI Insights */}
      <div className="bg-white p-6 rounded-xl shadow mb-10">
        <h2 className="text-xl font-semibold mb-4">
          🤖 AI Sustainability Insights
        </h2>

        <div className="space-y-3 text-gray-700">
          <p>
            <strong>AI Summary:</strong> {stats.aiInsights?.aiSummary}
          </p>

          <p>
            <strong>Risk Alert:</strong> {stats.aiInsights?.riskAlert}
          </p>

          <p>
            <strong>Growth Suggestion:</strong>{" "}
            {stats.aiInsights?.growthSuggestion}
          </p>
        </div>
      </div>

      {/* Sustainability Impact Progress */}

      <div className="bg-white p-6 rounded-xl shadow mb-10">
        <h2 className="text-xl font-semibold mb-4">
          🌱 Sustainability Progress
        </h2>

        <div className="space-y-5">
          <div>
            <p className="text-sm text-gray-600 mb-1">Plastic Saved</p>

            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className="bg-green-500 h-3 rounded-full"
                style={{ width: `${Math.min(stats.plasticSaved, 100)}%` }}
              ></div>
            </div>
          </div>

          <div>
            <p className="text-sm text-gray-600 mb-1">Carbon Avoided</p>

            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className="bg-blue-500 h-3 rounded-full"
                style={{ width: `${Math.min(stats.carbonAvoided, 100)}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>

      {/* Activity + Report Section */}
      <div className="grid grid-cols-2 gap-6">
        {/* Activity */}
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="font-semibold text-lg mb-4">Recent Activity</h2>

          <ul className="space-y-3 text-sm text-gray-600">
            {activities.map((activity, index) => (
              <li key={index}>✔ {activity.title}</li>
            ))}
          </ul>
        </div>

        {/* Reports */}
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="font-semibold text-lg mb-4">Impact Summary</h2>

          <ul className="space-y-3 text-sm text-gray-600">
            <li>🌱 Plastic saved this month: {stats.plasticSaved}</li>
            <li>🌍 Carbon avoided: {stats.carbonAvoided}</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
