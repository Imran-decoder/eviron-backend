import { useState } from "react";
import axios from "axios";
import { checkTransactionsStatus } from "../services/api";
import { CheckCircleIcon, ClockIcon, XCircleIcon } from "@heroicons/react/24/outline";

const StatusCheck = () => {
  const [customOrderId, setCustomOrderId] = useState("");
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleCheck = async () => {
    if (!customOrderId) return;
    setLoading(true);
    setStatus(null);
    try {
      const res = await checkTransactionsStatus(customOrderId);
      setStatus(res.data);
    //   try {
    //   const res = await axios.get(`/transaction-status/${orderId}`);
    //   setStatus(res.data);
    // } catch (e) {
    //   setStatus({ error: "Not found or error occurred" });
    // }
    } catch (err) {
      console.error(err);
      setStatus({ error: "Failed to fetch status" });
    } finally {
      setLoading(false);
    }
  };

  const renderStatusBadge = () => {
    if (!status || status.error) return null;

    const mapping = {
      success: {
        label: "SUCCESS",
        color: "bg-green-100 text-green-800",
        icon: <CheckCircleIcon className="w-5 h-5 inline mr-1" />,
      },
      pending: {
        label: "PENDING",
        color: "bg-yellow-100 text-yellow-800",
        icon: <ClockIcon className="w-5 h-5 inline mr-1" />,
      },
      failed: {
        label: "FAILED",
        color: "bg-red-100 text-red-800",
        icon: <XCircleIcon className="w-5 h-5 inline mr-1" />,
      },
    };

    const badge = mapping[status.status] || {
      label: status.status?.toUpperCase() || "UNKNOWN",
      color: "bg-gray-100 text-gray-600",
      icon: null,
    };

    return (
      <span
        className={`inline-flex items-center px-3 py-1 rounded-full font-semibold text-sm ${badge.color}`}
      >
        {badge.icon}
        {badge.label}
      </span>
    );
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-12 px-4">
      <div className="w-full max-w-lg bg-white/90 dark:bg-gray-900/90 rounded-3xl shadow-2xl border border-gray-200 dark:border-gray-700 p-10">
        <div className="flex flex-col items-center mb-6">
          <img src="/logo.svg" alt="Logo" className="w-24 h-24 mb-2" />
          <h2 className="text-3xl font-extrabold mb-1 text-fuchsia-700 dark:text-fuchsia-300" style={{ fontFamily: "'Montserrat', sans-serif" }}>
            Transaction Status Checker
          </h2>
          <p className="text-gray-500 dark:text-gray-300 text-center">
            Instantly check the status of any transaction by Order ID.
          </p>
        </div>

        <div className="flex gap-3 mb-4">
          <input
            type="text"
            placeholder="Enter Custom Order ID"
            value={customOrderId}
            onChange={(e) => setCustomOrderId(e.target.value)}
            className="flex-1 px-4 py-3 border-2 border-purple-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400 dark:bg-gray-800 dark:text-gray-200 transition text-lg"
          />
          <button
            onClick={handleCheck}
            disabled={!customOrderId || loading}
            className={`px-5 py-3 rounded-xl text-white font-semibold transition-colors ${
              !customOrderId || loading
                ? "bg-purple-300 cursor-not-allowed"
                : "bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
            } shadow-lg`}
          >
            {loading ? "Checking..." : "Check"}
          </button>
        </div>

        {status && (
          <div className="mt-4 p-6 bg-gray-50 dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 space-y-2 text-center">
            {status.error ? (
              <p className="text-red-500 font-semibold">{status.error}</p>
            ) : (
              <>
                <p className="text-gray-700 dark:text-gray-200 font-medium mb-2">
                  Status: {renderStatusBadge()}
                </p>
                {status.transaction_amount && (
                  <p className="text-gray-600 dark:text-gray-300">
                    Transaction Amount: <span className="font-semibold">₹{status.transaction_amount}</span>
                  </p>
                )}
                {status.order_amount && (
                  <p className="text-gray-600 dark:text-gray-300">
                    Order Amount: <span className="font-semibold">₹{status.order_amount}</span>
                  </p>
                )}
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default StatusCheck;