import { useEffect, useState } from "react";
import { fetchTransactionsBySchool } from "../services/api";
import Table from "../components/Table.jsx";

const SchoolTransactions = () => {
  const [schoolInput, setSchoolInput] = useState("");   // raw input from user
  const [schoolId, setSchoolId] = useState("");         // debounced value
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(false);

  const columns = [
    { key: "custom_order_id", label: "Order ID" },
    { key: "school_id", label: "School ID" },
    { key: "gateway_name", label: "Gateway Name" },
    { key: "order_amount", label: "Order Amount" },
    { key: "transaction_amount", label: "Transaction Amount" },
    { key: "status", label: "Status" },
  ];

  // Debounce input → set schoolId after 500ms of no typing
  useEffect(() => {
    const handler = setTimeout(() => {
      setSchoolId(schoolInput.trim());
    }, 500);

    return () => clearTimeout(handler);
  }, [schoolInput]);

  // Fetch transactions whenever debounced schoolId changes
  useEffect(() => {
    if (!schoolId) {
      setTransactions([]);
      return;
    }

    const loadData = async () => {
      setLoading(true);
      try {
        const res = await fetchTransactionsBySchool(schoolId);
        setTransactions(res.data || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [schoolId]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-start bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-12 px-4">
      <div className="w-full max-w-4xl bg-white/90 dark:bg-gray-900/90 rounded-3xl shadow-2xl border border-gray-200 dark:border-gray-700 p-10">
        <div className="flex flex-col items-center mb-8">
          <img src="/vite.svg" alt="Logo" className="w-14 h-14 mb-2" />
          <h2 className="text-3xl font-extrabold mb-1 text-fuchsia-700 dark:text-fuchsia-300" style={{ fontFamily: "'Montserrat', sans-serif" }}>
            School Transactions Lookup
          </h2>
          <p className="text-gray-500 dark:text-gray-300 text-center">
            Instantly view all transactions for a specific school.
          </p>
        </div>

        {/* School ID Input */}
        <div className="mb-8 flex justify-center">
          <input
            type="text"
            placeholder="Enter School ID"
            value={schoolInput}
            onChange={(e) => setSchoolInput(e.target.value)}
            className="w-full md:w-2/3 px-5 py-3 border-2 border-purple-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400 dark:bg-gray-800 dark:text-gray-200 transition text-lg"
          />
        </div>

        {loading ? (
          <div className="text-center py-10 text-gray-500 dark:text-gray-300 animate-pulse">
            🔄 Loading transactions...
          </div>
        ) : transactions.length > 0 ? (
          <div className="overflow-x-auto rounded-xl border border-gray-200 dark:border-gray-700 bg-white/80 dark:bg-gray-900/80 shadow-lg">
            <Table
              data={transactions}
              columns={columns}
              className="w-full"
              rowClassName="hover:bg-purple-50 dark:hover:bg-gray-800 transition-colors"
            />
          </div>
        ) : schoolId ? (
          <div className="text-center py-6 text-gray-500 dark:text-gray-400">
            No transactions found for school <span className="font-semibold text-fuchsia-700 dark:text-fuchsia-300">{schoolId}</span>.
          </div>
        ) : (
          <div className="text-center py-6 text-gray-500 dark:text-gray-400">
            Enter a School ID to see transactions.
          </div>
        )}
      </div>
    </div>
  );
};

export default SchoolTransactions;