import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";

export default function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [showForgot, setShowForgot] = useState(false);
  const [forgotEmail, setForgotEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  // ---------------- LOGIN ----------------
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://127.0.0.1:5000/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (res.ok) {
        localStorage.setItem(
          "user",
          JSON.stringify({
            username: data.username,
            email: form.email,
          })
        );

        navigate("/home");
      } else {
        alert(data.error || "Invalid email or password");
      }
    } catch (err) {
      alert("Backend not reachable");
    }
  };

  // ---------------- FORGOT PASSWORD ----------------
  const handleForgotPassword = async () => {
    if (!forgotEmail) {
      alert("Please enter your email");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch(
        "http://127.0.0.1:5000/api/forgot-password",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: forgotEmail }),
        }
      );

      const data = await res.json();

      if (res.ok) {
        alert("Password reset link sent to your email 📧");
        setShowForgot(false);
        setForgotEmail("");
      } else {
        alert(data.error || "Something went wrong");
      }
    } catch (err) {
      alert("Server error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#040B1E] via-[#071A38] to-[#020817] text-white">
      <div className="bg-[#050F2E]/80 p-8 rounded-xl w-full max-w-md relative border border-blue-500/30 shadow-[0_0_35px_rgba(59,130,246,0.35)]">

        <img src={logo} alt="logo" className="h-12 mb-6" />

        <h2 className="text-2xl font-bold mb-6">Sign In</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            name="email"
            type="email"
            placeholder="Email"
            required
            onChange={handleChange}
            className="w-full px-4 py-3 rounded bg-[#020817] border border-blue-500/20 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <input
            name="password"
            type="password"
            placeholder="Password"
            required
            onChange={handleChange}
            className="w-full px-4 py-3 rounded bg-[#020817] border border-blue-500/20 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <div className="text-right">
            <button
              type="button"
              onClick={() => setShowForgot(true)}
              className="text-sm text-blue-400 hover:underline"
            >
              Forgot password?
            </button>
          </div>

          <button className="w-full bg-blue-600 hover:bg-blue-700 py-3 rounded font-semibold transition">
            Sign In
          </button>
        </form>

        <p className="text-sm mt-4 text-center text-gray-300">
          Don’t have an account?{" "}
          <Link to="/signup" className="text-green-400 hover:underline">
            Sign Up
          </Link>
        </p>

        {/* ---------------- FORGOT PASSWORD MODAL ---------------- */}
        {showForgot && (
          <div className="absolute inset-0 bg-black/70 flex items-center justify-center rounded-xl">
            <div className="bg-[#050F2E] p-6 rounded-lg w-full max-w-sm border border-blue-500/30">
              <h3 className="text-xl font-semibold mb-4">
                Reset Password
              </h3>

              <input
                type="email"
                placeholder="Enter your email"
                value={forgotEmail}
                onChange={(e) => setForgotEmail(e.target.value)}
                className="w-full px-4 py-3 rounded bg-[#020817] border border-blue-500/20 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />

              <div className="flex gap-3">
                <button
                  onClick={handleForgotPassword}
                  disabled={loading}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 py-2 rounded transition"
                >
                  {loading ? "Sending..." : "Send Link"}
                </button>

                <button
                  onClick={() => setShowForgot(false)}
                  className="flex-1 bg-[#020817] hover:bg-blue-500/10 py-2 rounded border border-blue-500/20"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
