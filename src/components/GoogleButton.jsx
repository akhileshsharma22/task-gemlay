import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";

export default function GoogleButton({ className = "" }) {
  const { loginWithGoogle } = useAuth();
  const [loading, setLoading] = useState(false);

  async function handleGoogle() {
    try {
      setLoading(true);
      await loginWithGoogle();
      // on success user in context will cause UI updates; redirect if needed
    } catch (err) {
      console.error(err);
      alert("Google sign-in failed: " + (err.message || err));
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      onClick={handleGoogle}
      className={`w-full inline-flex items-center gap-3 px-4 py-2 rounded-md border text-sm ${className}`}
      aria-label="Login with Google"
    >
      <svg width="18" height="18" viewBox="0 0 48 48" className="inline-block">
        <path fill="#EA4335" d="M24 9.5v7.9h10.6C34.9 20.6 30.9 24 24 24c-6.6 0-12 5.4-12 12s5.4 12 12 12c6.6 0 12-5.4 12-12 0-1.1-.1-2.1-.3-3.1H24v-8.4h18.7C43 21.8 45 24.6 45 28c0 11-9 20-20 20S5 39 5 28 14 8 25 8c2.8 0 5.4.6 7.6 1.5L24 9.5z"/>
      </svg>

      <span>{loading ? "Signing in..." : "Continue with Google"}</span>
    </button>
  );
}
