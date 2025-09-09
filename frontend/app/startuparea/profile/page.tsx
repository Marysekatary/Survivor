"use client";

import { useEffect, useState } from "react";
import Cookies from "js-cookie";
import Footer from "@/app/footer/page";

type UserProfile = {
  id: number | string | null;
  name: string;
  email: string;
  role: string;
  founder_id: number | null;
  investor_id: number | null;
};

export default function ProfilePage() {
  const [user, setUser] = useState<UserProfile>({
    id: null,
    name: "",
    email: "",
    role: "",
    founder_id: null,
    investor_id: null,
  });

  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);

  const [formData, setFormData] = useState({ name: "", email: "", role: "" });

  const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL as string;

  function getToken() {
    return Cookies.get("token") || null;
  }

  useEffect(() => {
    (async () => {
      try {
        const token = getToken();
        if (!token) {
          alert("No auth token. Please log in.");
          return;
        }

        const res = await fetch(`${BACKEND_URL}/api/user/me`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok) {
          const txt = await res.text();
          alert(`Failed to load profile (${res.status}): ${txt}`);
          return;
        }
        const u = await res.json();
        setUser(u);
        setFormData({
          name: u.name || "",
          email: u.email || "",
          role: u.role || "",
        });
      } catch {
        alert("Backend unreachable. Please try again later.");
      }
    })();
  }, [BACKEND_URL]);

  async function saveProfile() {
    if (!formData.name.trim() || !formData.email.trim()) {
      alert("Name and email required.");
      return;
    }
    setSaving(true);
    try {
      const token = getToken();
      if (!token) {
        alert("No auth token. Please log in.");
        return;
      }
      const res = await fetch(`${BACKEND_URL}/api/user/me`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          role: formData.role,
        }),
      });
      if (!res.ok) {
        const txt = await res.text();
        if (res.status === 401) {
          alert("Session expired. Please log in again.");
        } else {
          alert(`Server error (${res.status}): ${txt}`);
        }
        return;
      }
      const updated = await res.json();
      setUser(updated);
      setEditing(false);
    } catch {
      alert("Network error while saving profile.");
    } finally {
      setSaving(false);
    }
  }

  function cancelEdit() {
    setFormData({
      name: user.name || "",
      email: user.email || "",
      role: user.role || "",
    });
    setEditing(false);
  }

  function getRoleBadgeColor(role: string) {
    switch (role) {
      case "founder":
        return "bg-blue-100 text-purple-200";
      case "investor":
        return "bg-green-100 text-purple-300";
      case "admin":
        return "bg-purple-100 text-pink-300";
      default:
        return "bg-gray-100 text-pink-400";
    }
  }
  return (
    <div
      className="min-h-screen"
      style={{
        background: "linear-gradient(to right, #c7d2fe, #F8CACF, #E4BEF8)",
        backgroundAttachment: "fixed",
      }}
    >
      <section className="text-center py-16 text-gray-800" style={{ background: "transparent" }}>
        <div className="container mx-auto px-6">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">My Profile</h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto mb-6">Settings & Public Information.</p>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href="/startuparea/dashboard"
              className="inline-block bg-purple-300 text-purple-600 font-semibold px-6 py-3 rounded-full shadow hover:bg-gray-100 transition"
            >
              Dashboard
            </a>
            <a
              href="/startuparea/opportunities"
              className="inline-block bg-purple-200 text-white font-semibold px-6 py-3 rounded-full shadow hover:bg-purple-700 transition"
            >
              Opportunities
            </a>
            <a
              href="/startuparea/messaging"
              className="inline-block bg-pink-200 text-white font-semibold px-6 py-3 rounded-full shadow hover:bg-pink-600 transition"
            >
              Instant Messaging
            </a>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-6 py-16">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="flex items-start justify-between mb-8">
              <div className="flex items-center space-x-4">
                <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                  {(user.name || "?").charAt(0).toUpperCase()}
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">{user.name || "Undefined"}</h2>
                  <p className="text-gray-600">{user.email || "Undefined"}</p>
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-sm font-medium mt-2 ${getRoleBadgeColor(
                      user.role
                    )}`}
                  >
                    {user.role || "Undefined"}
                  </span>
                </div>
              </div>
              {!editing && (
                <button
                  onClick={() => setEditing(true)}
                  className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition"
                >
                  Edit
                </button>
              )}
            </div>

            {!editing ? (
              <div className="grid gap-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">User ID</label>
                    <p className="text-gray-900 bg-gray-50 px-3 py-2 rounded-lg">{user.id ?? "Undefined"}</p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Role</label>
                    <p className="text-gray-900 bg-gray-50 px-3 py-2 rounded-lg">{user.role || "Undefined"}</p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Founder ID</label>
                    <p className="text-gray-900 bg-gray-50 px-3 py-2 rounded-lg">
                      {user.founder_id ? `#${user.founder_id}` : "N/A"}
                    </p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Investor ID</label>
                    <p className="text-gray-900 bg-gray-50 px-3 py-2 rounded-lg">
                      {user.investor_id ? `#${user.investor_id}` : "N/A"}
                    </p>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Full name</label>
                  <p className="text-gray-900 bg-gray-50 px-3 py-2 rounded-lg">{user.name || "Undefined"}</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email address</label>
                  <p className="text-gray-900 bg-gray-50 px-3 py-2 rounded-lg">{user.email || "Undefined"}</p>
                </div>
              </div>
            ) : (
              <div className="grid gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                    placeholder="Your full name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                    placeholder="your.email@example.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Role</label>
                  <select
                    value={formData.role}
                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  >
                    <option value="">Select a role</option>
                    <option value="founder">Founder</option>
                    <option value="investor">Investor</option>
                    <option value="admin">Administrator</option>
                  </select>
                </div>

                <div className="flex justify-end gap-3 pt-4">
                  <button
                    onClick={cancelEdit}
                    className="bg-gray-100 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-200 transition"
                    disabled={saving}
                  >
                    Cancel
                  </button>
                  <button
                    onClick={saveProfile}
                    disabled={saving}
                    className="bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700 transition disabled:opacity-50"
                  >
                    Save
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
