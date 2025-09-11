"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";

export default function SignUpPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [role, setRole] = useState<"startup" | "admin">("startup");
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (password !== confirmPassword) {
      setError("Passwords don't match");
      return;
    }

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/auth/register`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password, role }),
        }
      );

      if (response.ok) {
        const data = await response.json();

        Cookies.set("token", data.access_token, { expires: 7 });

        const meRes = await fetch(
          `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/user/me`,
          {
            headers: { Authorization: `Bearer ${data.access_token}` },
          }
        );

        if (meRes.ok) {
          const user = await meRes.json();
          localStorage.setItem("role", user.role);
          if (user.role === "startup") {
            router.push("/startuparea/profile");
          } else if (user.role === "admin") {
            router.push("/adminarea/dashboard");
          } else {
            router.push("/");
          }
        } else {
          router.push("/");
        }
      } else {
        const data = await response.json();
        setError(data.detail || "Error signing up");
      }
    } catch (err) {
      console.error(err);
      setError("An error occurred");
    }
  }

  return (
    <div
      className="min-h-screen flex items-center justify-center p-6"
      style={{
        background: "linear-gradient(to right, #EED5FB, #F8CACF, #EED5FB)",
      }}
    >
      <div
        className="w-full max-w-md rounded-xl shadow-lg p-8 text-white"
        style={{
          background: "linear-gradient(to right, #F6AEAE, #F6AEAE, #F6AEAE)",
        }}
      >
        <h2 className="text-3xl font-bold mb-6 text-center">Sign Up</h2>
        {error && <p className="text-red-200 text-center mb-4">{error}</p>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block mb-1 font-semibold">Register as</label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value as "startup" | "admin")}
              className="w-full px-4 py-2 rounded-lg border border-pink-200 text-gray-800 focus:ring-2 focus:ring-purple-400 outline-none"
            >
              <option value="startup">Startup</option>
              <option value="admin">Admin</option>
            </select>
          </div>
          <div>
            <label className="block mb-1 font-semibold">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="you@example.com"
              className="w-full px-4 py-2 rounded-lg border border-pink-200 text-gray-800 focus:ring-2 focus:ring-purple-400 outline-none"
            />
          </div>
          <div>
            <label className="block mb-1 font-semibold">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full px-4 py-2 rounded-lg border border-pink-200 text-gray-800 focus:ring-2 focus:ring-purple-400 outline-none"
            />
          </div>
          <div>
            <label className="block mb-1 font-semibold">Confirm Password</label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              className="w-full px-4 py-2 rounded-lg border border-pink-200 text-gray-800 focus:ring-2 focus:ring-purple-400 outline-none"
            />
          </div>
          <button
            type="submit"
            className="w-full py-2 rounded-full font-semibold shadow-md text-white transition"
            style={{
              background: "linear-gradient(to right, #F6AEAE, #F6AEAE, #F6AEAE)",
            }}
          >
            Sign Up
          </button>
        </form>
        <p className="mt-6 text-center">
          Already have an account?{" "}
          <a href="/login" className="font-bold underline text-white">
            Log In
          </a>
        </p>
      </div>
    </div>
  );
}