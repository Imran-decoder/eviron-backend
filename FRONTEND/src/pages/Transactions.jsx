import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { fetchTransactions } from "../services/api";
import { Calendar, Copy } from "lucide-react";

const Transactions = () => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState("");
  const [selectedSchools, setSelectedSchools] = useState([]);
  const [date, setDate] = useState("");
  const [sortField, setSortField] = useState("payment_time");
  const [sortOrder, setSortOrder] = useState("desc");
  const [toast, setToast] = useState("");

  const [searchParams, setSearchParams] = useSearchParams();

  useEffect(() => {
    const status = searchParams.get("status") || "";
    const school = searchParams.get("school")?.split(",") || [];
    const selectedDate = searchParams.get("date") || "";
    const sortF = searchParams.get("sortField") || "payment_time";
    const sortO = searchParams.get("sortOrder") || "desc";

    setSelectedStatus(status);
    setSelectedSchools(school.filter(Boolean));
    setDate(selectedDate);
    setSortField(sortF);
    setSortOrder(sortO);
  }, []);

  useEffect(() => {
    const params = {};
    if (selectedStatus) params.status = selectedStatus;
    if (selectedSchools.length) params.school = selectedSchools.join(",");
    if (date) params.date = date;
    if (sortField) params.sortField = sortField;
    if (sortOrder) params.sortOrder = sortOrder;
    setSearchParams(params);
  }, [selectedStatus, selectedSchools, date, sortField, sortOrder]);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        const res = await fetchTransactions({
          status: selectedStatus,
          school: selectedSchools.join(","),
          date,
          sortField,
          sortOrder,
        });
        setTransactions(res.data || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [selectedStatus, selectedSchools, date, sortField, sortOrder]);

  const toggleSchool = (school) => {
    setSelectedSchools((prev) =>
      prev.includes(school) ? prev.filter((s) => s !== school) : [...prev, school]
    );
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    setToast(`Copied: ${text}`);
    setTimeout(() => setToast(""), 2000);
  };

  const formatCurrency = (value) =>
    new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(value);

  return (
   <div className="min-h-screen bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-12 px-4">
     <div className="w-full p-4 md:p-8 bg-white/90 dark:bg-gray-900/90 rounded-3xl shadow-2xl border border-gray-200 dark:border-gray-700 relative">
        <div className="flex flex-col items-center mb-8">
          <img src="/logo.svg" alt="Logo" className="w-24 h-24 mb-2" />
          <h2 className="text-3xl font-extrabold mb-1 text-fuchsia-700 dark:text-fuchsia-300" style={{ fontFamily: "'Montserrat', sans-serif" }}>
            All Transactions
          </h2>
          <p className="text-gray-500 dark:text-gray-300 text-center">
            Filter, search, and explore all payment transactions.
          </p>
        </div>

        {toast && (
          <div className="absolute top-4 right-4 bg-blue-600 text-white px-4 py-2 rounded-lg shadow-md animate-slide-in z-50">
            {toast}
          </div>
        )}

        <div className="mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2 items-center">
            <input
              type="text"
              placeholder="Enter School ID"
              onKeyDown={(e) => {
                if (e.key === "Enter" && e.target.value) {
                  toggleSchool(e.target.value);
                  e.target.value = "";
                }
              }}
              className="px-4 py-2 border-2 border-purple-200 dark:border-gray-700 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-400 dark:bg-gray-800 dark:text-gray-200 placeholder-gray-400"
            />
            <button
              onClick={() => {}}
              className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-900 hover:to-pink-600 text-white rounded-xl shadow transition"
            >
              Search
            </button>
          </div>

          <div className="flex flex-wrap gap-3 items-center">
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="px-4 py-2 border-2 border-purple-200 dark:border-gray-700 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-400 dark:bg-gray-800 dark:text-gray-200"
            >
              <option value="">All Statuses</option>
              <option value="success">Success</option>
              <option value="pending">Pending</option>
              <option value="failed">Failed</option>
            </select>

            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-300" size={18} />
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="pl-10 pr-4 py-2 border-2 border-purple-200 dark:border-gray-700 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-400 dark:bg-gray-800 dark:text-gray-200"
              />
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-4">
          {selectedSchools.map((school) => (
            <span
              key={school}
              onClick={() => toggleSchool(school)}
              className="cursor-pointer px-3 py-1 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full text-sm shadow-sm hover:from-purple-600 hover:to-pink-600 transition"
            >
              {school} ×
            </span>
          ))}
        </div>

        {loading ? (
          <div className="text-center py-10 text-gray-500 dark:text-gray-300 animate-pulse">
            Loading transactions...
          </div>
        ) : transactions.length === 0 ? (
          <div className="text-center py-6 text-gray-500 dark:text-gray-300">
            No transactions found.
          </div>
        ) : (
          <div className="overflow-x-auto rounded-xl border border-gray-200 dark:border-gray-700 bg-white/80 dark:bg-gray-900/80 shadow-lg ">
            <table className="min-w-full border-collapse table-auto ">
              <thead className="bg-purple-50 dark:bg-gray-800 text-gray-700 dark:text-gray-200 ">
                <tr>
                  <th className="py-3 px-4 border-b">Sr No</th>
                  <th className="py-3 px-4 border-b">School ID</th>
                  <th className="py-3 px-4 border-b">Order ID</th>
                  <th className="py-3 px-4 border-b">Order Amount</th>
                  <th className="py-3 px-4 border-b">Transaction Amount</th>
                  <th className="py-3 px-4 border-b">Payment Method</th>
                  <th className="py-3 px-4 border-b">Status</th>
                  <th className="py-3 px-4 border-b">Collect ID</th>
                </tr>
              </thead>
              <tbody className="text-gray-800 dark:text-gray-200 ">
                {transactions.map((tx, idx) => (
                  <tr
                    key={tx.collect_id}
                    className="hover:bg-purple-200 dark:hover:bg-gray-900 transition-colors hover:cursor-pointer hover:text-fuchsia-900 hover:font-semibold "
                  >
                    <td className="py-2 px-4 border-b">{idx + 1}</td>
                    <td className="py-2 px-4 border-b">{tx.school_id}</td>
                    <td
                      className="py-2 px-4 border-b cursor-pointer flex items-center gap-1 hover:text-fuchsia-900"
                      onClick={() => copyToClipboard(tx.custom_order_id)}
                      title={tx.custom_order_id}
                    >
                      {tx.custom_order_id.length > 8 
                        ? `${tx.custom_order_id.slice(0,6)}...${tx.custom_order_id.slice(-2)}`
                        : tx.custom_order_id
                      } 
                      <Copy size={16} />
                    </td>
                    <td className="py-2 px-4 border-b">{formatCurrency(tx.order_amount)}</td>
                    <td className="py-2 px-4 border-b">{formatCurrency(tx.transaction_amount)}</td>
                    <td className="py-2 px-4 border-b">{tx.gateway_name}</td>
                    <td className="py-2 px-4 border-b capitalize">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          tx.status === "success"
                            ? "bg-cyan-100 text-cyan-700"
                            : tx.status === "pending"
                            ? "bg-yellow-100 text-yellow-700"
                            : tx.status === "failed"
                            ? "bg-pink-100 text-pink-700"
                            : "bg-gray-100 text-gray-700"
                        }`}
                      >
                        {tx.status}
                      </span>
                    </td>
                    <td
                      className="py-2 px-4 border-b cursor-pointer flex items-center gap-1 hover:text-fuchsia-900"
                      onClick={() => copyToClipboard(tx.collect_id)}
                      title={tx.collect_id}
                    >
                      {tx.collect_id.length > 8
                        ? `${tx.collect_id.slice(0,10)}...${tx.collect_id.slice(-3)}`
                        : tx.collect_id
                      } <Copy size={16} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Transactions;