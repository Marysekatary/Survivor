"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/auth/login`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password }),
        }
      );

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        setError(err.detail || "Email or password is incorrect");
        return;
      }

      const data = await res.json();
      const token = data.access_token;
      if (!token) {
        setError("No token returned from server");
        return;
      }

      Cookies.set("token", token, {
        expires: 7,
        sameSite: "strict",
        secure: process.env.NODE_ENV === "production",
      });

      const meRes = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/user/me`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      if (meRes.ok) {
        const user = await meRes.json();
        localStorage.setItem("role", user.role);
        if (user.role === "startup") {
          window.location.href = "/startuparea/profile";
        } else if (user.role === "admin") {
          window.location.href = "/adminarea/dashboard";
        } else {
          router.push("/");
        }
      } else {
        router.push("/");
      }
    } catch {
      setError("An error occurred while logging in");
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
        <h2 className="text-3xl font-bold mb-6 text-center">Log In</h2>
        {error && <p className="text-red-200 text-center mb-4">{error}</p>}
        <form onSubmit={handleSubmit} className="space-y-4">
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
          <button
            type="submit"
            className="w-full py-2 rounded-full font-semibold shadow-md text-white transition"
            style={{
              background: "linear-gradient(to right, #F8CACF, #F8CACF, #F8CACF)",
            }}
          >
            Log In
          </button>
        </form>
        <p className="mt-6 text-center">
          Don&apos;t have an account?{" "}
          <a href="/signin" className="font-bold underline text-white">
            Sign Up
          </a>
        </p>
      </div>
    </div>
  );
}