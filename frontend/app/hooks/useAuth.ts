"use client";

import { useEffect, useState } from "react";
import Cookies from "js-cookie";

export function useAuth() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const token = Cookies.get("token");
    setIsAuthenticated(!!token);
  }, []);

  function logout() {
    Cookies.remove("token");
    setIsAuthenticated(false);
    window.location.href = "/";
  }

  return { isAuthenticated, logout };
}
