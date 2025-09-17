import { Navbar } from "../components/Navbar";

export const DashboardLayout = ({ children }) => {
  return (
    <div className="flex min-h-screen bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Main Content Area */}
      <div className="flex-1 flex flex-col items-center justify-center">
        <Navbar />
        <main className="flex-1 w-full max-w-full mx-auto p-10 mt-8 rounded-3xl shadow-2xl bg-white/80 dark:bg-gray-900/80 border border-gray-200 dark:border-gray-700">
          {children}
        </main>
      </div>
    </div>
  );
};