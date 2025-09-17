import { useState } from "react";
import { loginUser } from "../services/api";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await loginUser(form);
      if (!res.token) throw new Error("Login failed: No token returned");

      localStorage.setItem("token", res.token);
      if (res.user?.username) localStorage.setItem("userName", res.user.username);

      alert("Login successful!");
      navigate("/transactions");
    } catch (err) {
      console.error(err);
      setError(err.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-purple-200 via-pink-100 to-yellow-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <form
        onSubmit={handleSubmit}
        className="bg-white/90 dark:bg-gray-900/90 p-10 rounded-3xl shadow-2xl w-full max-w-lg border border-gray-200 dark:border-gray-700"
        style={{ backdropFilter: "blur(6px)" }}
      >
        <div className="flex flex-col items-center mb-6">
          <img src="/logo.svg" alt="Logo" className="w-24 h-24 mb-2" />
          <h2 className="text-4xl font-bold mb-1 text-purple-700 dark:text-purple-300" style={{ fontFamily: "'Montserrat', sans-serif" }}>
            Welcome Back
          </h2>
          <p className="text-gray-500 dark:text-gray-300 text-sm">Sign in to your EduViron account</p>
        </div>

        {error && (
          <p className="text-red-500 text-sm mb-4 text-center">{error}</p>
        )}

        <div className="mb-4">
          <input
            type="text"
            name="username"
            placeholder="Username"
            value={form.username}
            onChange={handleChange}
            className="w-full px-4 py-3 border-2 border-purple-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400 dark:bg-gray-800 dark:text-gray-200 transition"
            required
          />
        </div>

        <div className="mb-6">
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            className="w-full px-4 py-3 border-2 border-purple-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400 dark:bg-gray-800 dark:text-gray-200 transition"
            required
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold hover:from-purple-600 hover:to-pink-600 transition disabled:opacity-50 shadow-lg"
        >
          {loading ? "Logging in..." : "Login"}
        </button>

        <p className="mt-6 text-sm text-center text-gray-600 dark:text-gray-300">
          Don&apos;t have an account?{" "}
          <a href="/sign-up" className="text-pink-600 hover:underline font-semibold">
            Sign Up
          </a>
        </p>
      </form>
    </div>
  );
};

export default Login;