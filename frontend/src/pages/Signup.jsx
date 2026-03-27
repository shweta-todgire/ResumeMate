import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import sideImg from "../assets/signup-side.png";
import logo from "../assets/logo.png";

export default function Signup() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    username: "",
    password: "",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://127.0.0.1:5000/api/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (res.ok) {
        alert("Registered successfully! Please login.");
        navigate("/login");
      } else {
        alert(data.error || data.message || "Signup failed");
      }
    } catch (err) {
      console.error(err);
      alert("Server error. Backend not reachable.");
    }
  };

  return (
    <div className="min-h-screen flex bg-gradient-to-br from-[#040B1E] via-[#071A38] to-[#020817] text-white">

      {/* LEFT IMAGE */}
      <div className="hidden lg:flex w-1/2 items-center justify-center">
        <img
          src={sideImg}
          alt="ResumeMate"
          className="w-[80%] drop-shadow-[0_0_50px_rgba(59,130,246,0.35)]"
        />
      </div>

      {/* RIGHT FORM */}
      <div className="w-full lg:w-1/2 flex items-center justify-center px-10">
        <div className="
          w-full max-w-md
          bg-[#050F2E]/80
          p-8
          rounded-xl
          border border-blue-500/30
          shadow-[0_0_35px_rgba(59,130,246,0.35)]
        ">

          <img src={logo} alt="ResumeMate" className="h-12 mb-6" />

          <h2 className="text-2xl font-bold mb-6">
            Create your account
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              name="email"
              type="email"
              placeholder="Email"
              required
              onChange={handleChange}
              className="
                w-full px-4 py-3 rounded
                bg-[#020817]
                border border-blue-500/20
                focus:outline-none focus:ring-2 focus:ring-blue-500
              "
            />

            <input
              name="username"
              type="text"
              placeholder="Username"
              required
              onChange={handleChange}
              className="
                w-full px-4 py-3 rounded
                bg-[#020817]
                border border-blue-500/20
                focus:outline-none focus:ring-2 focus:ring-blue-500
              "
            />

            <input
              name="password"
              type="password"
              placeholder="Password (Min 6, 1 uppercase, 1 number)"
              required
              onChange={handleChange}
              className="
                w-full px-4 py-3 rounded
                bg-[#020817]
                border border-blue-500/20
                focus:outline-none focus:ring-2 focus:ring-blue-500
              "
            />

            <button
              type="submit"
              className="
                w-full bg-blue-600 hover:bg-blue-700
                py-3 rounded font-semibold transition
              "
            >
              Sign Up
            </button>
          </form>

          <p className="text-sm text-gray-400 mt-4 text-center">
            Already have an account?{" "}
            <Link to="/login" className="text-blue-400 hover:underline">
              Sign In
            </Link>
          </p>

        </div>
      </div>
    </div>
  );
}
