"use client";
import React, { useEffect, useState } from "react";
import axios from "axios";
import { Line, Bar, Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from "chart.js";
import { TrendingUp, CheckCircle2, XCircle, Clock } from "lucide-react";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

const PaymentsAnalytics = () => {
  const [data, setData] = useState({ monthlyRevenue: [], monthlyStatus: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/analytics/payments");
        setData(res.data);
      } catch (err) {
        console.error("Analytics fetch failed:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchAnalytics();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-[60vh] bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        <p className="text-lg text-gray-500 animate-pulse">🚀 Loading analytics...</p>
      </div>
    );
  }

  // totals
  const totalRevenue = data.monthlyRevenue.reduce((acc, cur) => acc + cur.amount, 0);
  const totalSuccess = data.monthlyStatus.reduce((acc, cur) => acc + (cur.success || 0), 0);
  const totalFailed = data.monthlyStatus.reduce((acc, cur) => acc + (cur.failed || 0), 0);
  const totalPending = data.monthlyStatus.reduce((acc, cur) => acc + (cur.pending || 0), 0);

  // chart data
  const revenueData = {
    labels: data.monthlyRevenue.map((m) => m.month),
    datasets: [
      {
        label: "Revenue",
        data: data.monthlyRevenue.map((m) => m.amount),
        borderColor: "#a21caf",
        backgroundColor: "rgba(168,85,247,0.15)",
        tension: 0.5,
        fill: true,
        pointRadius: 5,
        pointBackgroundColor: "#a21caf",
      },
    ],
  };

  const statusData = {
    labels: data.monthlyStatus.map((s) => s.month),
    datasets: [
      {
        label: "Success",
        data: data.monthlyStatus.map((s) => s.success),
        backgroundColor: "#22d3ee",
        borderRadius: 10,
      },
      {
        label: "Failed",
        data: data.monthlyStatus.map((s) => s.failed),
        backgroundColor: "#f472b6",
        borderRadius: 10,
      },
      {
        label: "Pending",
        data: data.monthlyStatus.map((s) => s.pending),
        backgroundColor: "#fde68a",
        borderRadius: 10,
      },
    ],
  };

  const pieData = {
    labels: ["Success", "Failed", "Pending"],
    datasets: [
      {
        data: [totalSuccess, totalFailed, totalPending],
        backgroundColor: ["#22d3ee", "#f472b6", "#fde68a"],
        borderColor: "#fff",
        borderWidth: 3,
      },
    ],
  };

  const cardConfig = [
    {
      title: "Total Revenue",
      value: `₹${totalRevenue}`,
      color: "text-fuchsia-700",
      icon: <TrendingUp className="w-7 h-7 text-fuchsia-700" />,
    },
    {
      title: "Success Payments",
      value: totalSuccess,
      color: "text-cyan-600",
      icon: <CheckCircle2 className="w-7 h-7 text-cyan-600" />,
    },
    {
      title: "Failed Payments",
      value: totalFailed,
      color: "text-pink-500",
      icon: <XCircle className="w-7 h-7 text-pink-500" />,
    },
    {
      title: "Pending Payments",
      value: totalPending,
      color: "text-yellow-500",
      icon: <Clock className="w-7 h-7 text-yellow-500" />,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 text-gray-900 dark:text-gray-100 p-8 space-y-12">
      <div className="flex flex-col items-center mb-8">
        <img src="/vite.svg" alt="Logo" className="w-16 h-16 mb-2" />
        <h1 className="text-4xl font-extrabold text-fuchsia-700 dark:text-fuchsia-300 mb-2 tracking-tight" style={{ fontFamily: "'Montserrat', sans-serif" }}>
          Payment Insights
        </h1>
        <p className="text-gray-600 dark:text-gray-300 text-center">
          Visualize your school’s payment performance at a glance.
        </p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
        {cardConfig.map((stat, i) => (
          <div
            key={i}
            className="bg-white/80 dark:bg-gray-900/80 rounded-3xl p-7 shadow-xl border border-gray-200 dark:border-gray-700 flex flex-col items-center hover:scale-105 transition-transform"
          >
            <div className="flex items-center justify-center mb-2">{stat.icon}</div>
            <h3 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">{stat.title}</h3>
            <p className={`text-2xl font-bold mt-2 ${stat.color}`}>{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Line + Pie Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
        <div className="bg-white/80 dark:bg-gray-900/80 rounded-3xl shadow-xl p-7 border border-gray-200 dark:border-gray-700">
          <h2 className="text-xl font-semibold mb-4 text-fuchsia-700 dark:text-fuchsia-300 text-center">
            Revenue Growth
          </h2>
          <Line
            data={revenueData}
            options={{
              responsive: true,
              plugins: { legend: { display: false } },
              scales: {
                x: { ticks: { color: "#a21caf" }, grid: { color: "#f3e8ff" } },
                y: { ticks: { color: "#a21caf" }, grid: { color: "#f3e8ff" } },
              },
            }}
          />
        </div>

        <div className="bg-white/80 dark:bg-gray-900/80 rounded-3xl shadow-xl p-7 border border-gray-200 dark:border-gray-700 flex flex-col justify-center">
          <h2 className="text-xl font-semibold mb-4 text-fuchsia-700 dark:text-fuchsia-300 text-center">
            Payment Distribution
          </h2>
          <div className="max-w-xs mx-auto">
            <Doughnut
              data={pieData}
              options={{
                plugins: {
                  legend: {
                    position: "bottom",
                    labels: { color: "#a21caf", font: { size: 14 } },
                  },
                },
              }}
            />
          </div>
        </div>
      </div>

      {/* Bar chart */}
      <div className="bg-white/80 dark:bg-gray-900/80 rounded-3xl shadow-xl p-7 border border-gray-200 dark:border-gray-700">
        <h2 className="text-xl font-semibold mb-4 text-fuchsia-700 dark:text-fuchsia-300 text-center">
          Monthly Status Breakdown
        </h2>
        <Bar
          data={statusData}
          options={{
            responsive: true,
            plugins: { legend: { position: "top", labels: { color: "#a21caf" } } },
            scales: {
              x: { ticks: { color: "#a21caf" }, grid: { color: "#f3e8ff" } },
              y: { ticks: { color: "#a21caf" }, grid: { color: "#f3e8ff" } },
            },
          }}
        />
      </div>
    </div>
  );
};

export default PaymentsAnalytics;