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
    window.location.href = "/"; // redirection home
  }

  return (
    <nav
      className="bg-white shadow-md px-6 py-4"
      style={{
        background: "linear-gradient(to right, #EED5FB, #F8CACF, #EED5FB)",
      }}
    >
      <div className="flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold">
          JEB
        </Link>

        {/* Menu principal */}
        <ul className="hidden sm:flex gap-6 mx-auto">
          <li><Link href="/">Home</Link></li>
          <li><Link href="/projects">Projects</Link></li>
          <li><Link href="/events">Events</Link></li>
          <li><Link href="/news">News</Link></li>
          <li><Link href="/about">About</Link></li>
          <li><Link href="/investor">Investor</Link></li>
        </ul>

        {/* Boutons Login / Sign in / Logout */}
        <div className="hidden sm:flex gap-3">
          {!isAuthenticated ? (
            <>
              <Link href="/login">
                <button className="px-3 py-1 rounded-md border border-gray-300 hover:bg-gray-100">
                  Log in
                </button>
              </Link>
              <Link href="/signin">
                <button className="px-3 py-1 rounded-md bg-gray-800 text-white hover:bg-gray-700">
                  Sign in
                </button>
              </Link>
            </>
          ) : (
            <button
              onClick={handleLogout}
              className="px-3 py-1 rounded-md bg-red-600 text-white hover:bg-red-700"
            >
              Log out
            </button>
          )}
        </div>

        {/* Bouton menu mobile */}
        <button
          className="sm:hidden text-2xl"
          onClick={() => setIsOpen(!isOpen)}
        >
          ☰
        </button>
      </div>

      {/* Menu mobile */}
      {isOpen && (
        <div className="sm:hidden mt-4 flex flex-col gap-4 text-center">
          <Link href="/home">
            <button className="w-full px-3 py-2 rounded-md hover:bg-gray-100">Home</button>
          </Link>
          <Link href="/projects">
            <button className="w-full px-3 py-2 rounded-md hover:bg-gray-100">Projects</button>
          </Link>
          <Link href="/events">
            <button className="w-full px-3 py-2 rounded-md hover:bg-gray-100">Events</button>
          </Link>
          <Link href="/news">
            <button className="w-full px-3 py-2 rounded-md hover:bg-gray-100">News</button>
          </Link>
          <Link href="/about">
            <button className="w-full px-3 py-2 rounded-md hover:bg-gray-100">About</button>
          </Link>
          <Link href="/investor">
            <button className="w-full px-3 py-2 rounded-md hover:bg-gray-100">Investor</button>
          </Link>

          {!isAuthenticated ? (
            <>
              <Link href="/login">
                <button className="w-full px-3 py-2 rounded-md border border-gray-300 hover:bg-gray-100">
                  Log in
                </button>
              </Link>
              <Link href="/signin">
                <button className="w-full px-3 py-2 rounded-md bg-gray-800 text-white hover:bg-gray-700">
                  Sign in
                </button>
              </Link>
            </>
          ) : (
            <button
              onClick={handleLogout}
              className="w-full px-3 py-2 rounded-md bg-red-600 text-white hover:bg-red-700"
            >
              Log out
            </button>
          )}
        </div>
      )}
    </nav>
  );
}
