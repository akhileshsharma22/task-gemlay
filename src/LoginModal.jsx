// src/LoginModal.jsx
import React, { useRef, useState } from "react";
import { signInWithPopup } from "firebase/auth";
import { auth, googleProvider } from "./firebase/firebaseConfig";

export default function LoginModal({ open, onClose, onLoginSuccess }) {
  const [phone, setPhone] = useState("");
  const [sending, setSending] = useState(false);
  const overlayRef = useRef();

  if (!open) return null;

  function closeOnOverlay(e) {
    if (e.target === overlayRef.current) onClose?.();
  }

  async function handleGetOtp(e) {
    e.preventDefault();
    if (!phone || phone.length < 6) {
      alert("Please enter a valid phone number.");
      return;
    }
    try {
      setSending(true);
      await new Promise((r) => setTimeout(r, 800));
      alert("OTP requested (simulation). Implement Firebase phone auth for real OTP.");
    } catch (err) {
      console.error(err);
      alert("Could not request OTP: " + (err.message || err));
    } finally {
      setSending(false);
    }
  }

  async function handleGoogleSignIn() {
    try {
      // this opens the Google popup and returns the result
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;
      // build a small object to pass to parent
      const googleUser = {
        provider: "google",
        displayName: user.displayName || "",
        photoURL: user.photoURL || "",
      };

      // if parent provided a callback, call it
      if (typeof onLoginSuccess === "function") {
        onLoginSuccess(googleUser);
      } else {
        // otherwise just close the modal
        onClose?.();
      }
    } catch (err) {
      console.error("Google sign-in error:", err);
      alert("Google sign-in failed: " + (err.message || err));
    }
  }

  return (
    <div
      ref={overlayRef}
      onMouseDown={closeOnOverlay}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
    >
      <div className="bg-white w-full max-w-md rounded-2xl shadow-xl overflow-hidden relative">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-400 hover:text-gray-700"
          aria-label="Close"
        >
          ✕
        </button>

        <div className="p-8">
          <div className="flex flex-col items-center mb-6">
            <img src="src/assets/logo.jpg" alt="logo" className="h-14 w-auto" />
            <h3 className="mt-3 text-sm text-gray-600 tracking-wider">LOGIN / SIGN UP</h3>
          </div>

          <form onSubmit={handleGetOtp} className="space-y-4">
            <div className="relative">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 flex items-center gap-2">
                <img src="src/assets/india.png" alt="IN" className="h-5 w-5 rounded-sm" />
                <span className="text-sm text-gray-600">+91</span>
              </div>

              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Enter mobile number"
                className="w-full pl-20 pr-4 py-3 rounded-full border border-gray-200 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                aria-label="Phone number"
              />
            </div>

            <p className="text-xs text-center text-gray-500">
              By continuing, I agree to the{" "}
              <a className="text-emerald-600 underline">Terms of Use</a> &{" "}
              <a className="text-emerald-600 underline">Privacy Policy</a>.
            </p>

            {/* GET OTP button (same look; only background via inline style kept earlier) */}
            <button
              type="submit"
              className="w-full py-3 rounded-full text-white font-medium"
              style={{ backgroundColor: "#1A6F5C" }}
              disabled={sending}
            >
              {sending ? "Requesting..." : "GET OTP"}
            </button>
          </form>

          <div className="mt-6 flex items-center gap-3">
            <div className="flex-1 h-px bg-gray-200"></div>
            <div className="text-xs text-gray-400">Or</div>
            <div className="flex-1 h-px bg-gray-200"></div>
          </div>

          <div className="mt-6">
            {/* Google button — this now triggers Firebase Google sign-in */}
            <button
              onClick={handleGoogleSignIn}
              className="w-full flex items-center justify-center gap-3 border rounded-full py-3"
            >
              <img src="src/assets/google1.png" alt="Google" className="h-5 w-5" />
              <span className="text-sm text-gray-700">Continue with Google</span>
            </button>
          </div>

          <div className="mt-6 text-center text-sm text-gray-600">
            <div>
              Don’t have an account? <a className="text-emerald-600 underline">Sign up</a>
            </div>
            <div className="mt-2">
              Having Trouble in logging in? <a className="text-emerald-600 underline">Get Help</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
