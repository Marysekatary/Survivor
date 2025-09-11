"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import Cookies from "js-cookie";

export default function NavigationBar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const token = Cookies.get("token");
    setIsAuthenticated(!!token);
  }, []);

  function handleLogout() {
    Cookies.remove("token");
    setIsAuthenticated(false);
    window.location.href = "/";
  }

  return (
    <nav
      className="shadow-md px-6 py-4"
      style={{
        background: "linear-gradient(to right, #EED5FB, #F8CACF, #EED5FB)",
      }}
    >
      <div className="flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold">
          JEB
        </Link>
        <ul className="hidden sm:flex gap-6 mx-auto">
          <li><Link href="/">Home</Link></li>
          <li><Link href="/projects">Projects</Link></li>
          <li><Link href="/events">Events</Link></li>
          <li><Link href="/news">News</Link></li>
          <li><Link href="/about">About</Link></li>
        </ul>
        <div className="hidden sm:flex gap-3">
          {!isAuthenticated ? (
            <>
              <Link href="/login">
                <button
                  className="px-4 py-2 rounded-full text-white font-semibold shadow hover:opacity-90 transition"
                  style={{
                    background: "linear-gradient(to right, #F6AEAE, #F6AEAE, #F6AEAE)",
                  }}
                >
                  Log in
                </button>
              </Link>
              <Link href="/signin">
                <button
                  className="px-4 py-2 rounded-full text-white font-semibold shadow hover:opacity-90 transition"
                  style={{
                    background: "linear-gradient(to right, #F6AEAE, #F6AEAE, #F6AEAE)",
                  }}
                >
                  Sign in
                </button>
              </Link>
            </>
          ) : (
            <button
              onClick={handleLogout}
              className="px-4 py-2 rounded-full text-white font-semibold shadow hover:opacity-90 transition"
              style={{
                background: "linear-gradient(to right, #F8CACF, #F8CACF)",
              }}
            >
              Log out
            </button>
          )}
        </div>
        <button
          className="sm:hidden text-2xl"
          onClick={() => setIsOpen(!isOpen)}
        >
          ☰
        </button>
      </div>

      {isOpen && (
        <div className="sm:hidden mt-4 flex flex-col gap-4 text-center">
          <Link href="/"><button className="w-full px-3 py-2">Home</button></Link>
          <Link href="/projects"><button className="w-full px-3 py-2">Projects</button></Link>
          <Link href="/events"><button className="w-full px-3 py-2">Events</button></Link>
          <Link href="/news"><button className="w-full px-3 py-2">News</button></Link>
          <Link href="/about"><button className="w-full px-3 py-2">About</button></Link>

          {!isAuthenticated ? (
            <>
              <Link href="/login">
                <button
                  className="w-full px-4 py-2 rounded-full text-white font-semibold shadow hover:opacity-90 transition"
                  style={{
                    background: "linear-gradient(to right, #F6AEAE, #F6AEAE, #F6AEAE)",
                  }}
                >
                  Log in
                </button>
              </Link>
              <Link href="/signin">
                <button
                  className="w-full px-4 py-2 rounded-full text-white font-semibold shadow hover:opacity-90 transition"
                  style={{
                    background: "linear-gradient(to right, #F6AEAE, #F6AEAE, #F6AEAE)",
                  }}
                >
                  Sign in
                </button>
              </Link>
            </>
          ) : (
            <button
              onClick={handleLogout}
              className="w-full px-4 py-2 rounded-full text-white font-semibold shadow hover:opacity-90 transition"
              style={{
                background: "linear-gradient(to right, #f87171, #ef4444)",
              }}
            >
              Log out
            </button>
          )}
        </div>
      )}
    </nav>
  );
}