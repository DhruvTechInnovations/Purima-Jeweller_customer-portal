"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { useRouter, usePathname } from "next/navigation";
import private_api from "@/services/private_api";
import { clearAuthToken, setAuthToken } from "@/services/token";
import { Sparkles, Lock, X, LogIn, UserPlus } from "lucide-react";
import { authService } from "@/services/authService";

export interface User {
  id: string | number;
  name?: string;
  email?: string;
  phone?: string;
  role?: string;
  [key: string]: any;
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (token: string, userData?: User) => void;
  logout: () => void;
  requireAuth: (actionCallback: () => void, actionMessage?: string) => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Modal state for unauthenticated action intercepts
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [modalMessage, setModalMessage] = useState<string>("Sign in to continue");
  const [pendingAction, setPendingAction] = useState<(() => void) | null>(null);

  const router = useRouter();
  const pathname = usePathname();

  /**
   * On mount — no localStorage.
   * The session is "fresh" every page load unless you use httpOnly cookies
   * (handled by withCredentials on private_api) or a refresh-token endpoint.
   * If your backend sets an httpOnly cookie, validate it here.
   */
  useEffect(() => {
    const validateSession = async () => {
      try {
        // Only attempt validation if the backend sets httpOnly cookies
        // (withCredentials: true already sends them via private_api).
        const res = await private_api.post("/v1/auth/validate");
        const userData = res.data?.data || res.data?.user || null;
        console.log('user data from auth provider', res.data)
        const returnedToken = res.data?.accessToken || res.data?.token || null;

        if (returnedToken) {
          setAuthToken(returnedToken);
          setToken(returnedToken);
        }
        if (userData) {
          setUser(userData);
        }
      } catch {
        // No valid session — user needs to log in
        setAuthToken(null);
        setToken(null);
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    };

    validateSession();
  }, []);

  /**
   * Call this after a successful login API response.
   * Stores token in-memory via setAuthToken (not localStorage).
   */
  const login = useCallback((newToken: string, userData?: User) => {
    setAuthToken(newToken);   // attach to private_api axios headers
    setToken(newToken);       // store in React state
    setUser(userData ?? { id: "user", token: newToken });
  }, []);

  /**
   * Clear token from memory and React state, redirect to home.
   */
  // const logout = useCallback(async () => {
  //   await authService.logout()
  //   setAuthToken(null);
  //   setToken(null);
  //   setUser(null);
  //   router.push("/");
  // }, [router]);
  const logout = useCallback(async () => {
    try {
      await authService.logout();
    } finally {
      setAuthToken(null);
      setToken(null);
      setUser(null);
      clearAuthToken()

      router.replace("/");
    }
  }, [router]);

  /**
   * Production-grade Action Gatekeeper:
   * Returns true if user is logged in and executes action.
   * If not logged in, opens the LoginRequiredModal with the context message.
   */
  const requireAuth = useCallback(
    (actionCallback: () => void, actionMessage: string = "Sign in to access this feature") => {
      const loggedIn = Boolean(token || user);

      if (loggedIn) {
        actionCallback();
        return true;
      } else {
        setModalMessage(actionMessage);
        setPendingAction(() => actionCallback);
        setIsModalOpen(true);
        return false;
      }
    },
    [token, user]
  );

  const handleModalLogin = () => {
    setIsModalOpen(false);
    const returnUrl = encodeURIComponent(pathname);
    router.push(`/login?returnTo=${returnUrl}`);
  };

  const handleModalRegister = () => {
    setIsModalOpen(false);
    const returnUrl = encodeURIComponent(pathname);
    router.push(`/register?returnTo=${returnUrl}`);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: Boolean(user || token),
        isLoading,
        login,
        logout,
        requireAuth,
      }}
    >
      {children}

      {/* Production-grade Login Required Modal */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn"
          onClick={() => setIsModalOpen(false)}
        >
          <div
            className="w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden border border-[var(--brand-gold-1)]/30 p-6 text-center relative"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Icon */}
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 hover:bg-gray-200 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Lock Icon Header */}
            <div className="w-16 h-16 rounded-full bg-[var(--brand-gold-1)]/15 text-[var(--brand-maroon)] flex items-center justify-center mx-auto mb-4 border border-[var(--brand-gold-1)]/30">
              <Lock className="w-8 h-8 text-[var(--brand-maroon)]" />
            </div>

            {/* Badge */}
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--brand-maroon)]/10 text-[var(--brand-maroon)] text-xs font-semibold uppercase tracking-wider mb-2">
              <Sparkles className="w-3.5 h-3.5 text-[var(--brand-gold-1)]" />
              Purnima Privileges
            </div>

            {/* Title & Message */}
            <h3 className="text-xl font-bold text-[var(--brand-maroon)] mb-2">
              Login Required
            </h3>
            <p className="text-sm text-gray-600 mb-6 leading-relaxed">
              {modalMessage}
            </p>

            {/* Action Buttons */}
            <div className="space-y-3">
              <button
                onClick={handleModalLogin}
                className="w-full py-3.5 px-4 rounded-xl bg-[var(--brand-maroon)] text-white font-semibold text-sm flex items-center justify-center gap-2 hover:bg-[var(--brand-maroon)]/90 transition-all shadow-md cursor-pointer"
              >
                <LogIn className="w-4 h-4 text-[var(--brand-gold-1)]" />
                Sign In to Continue
              </button>

              <button
                onClick={handleModalRegister}
                className="w-full py-3 px-4 rounded-xl border border-[var(--brand-maroon)]/20 text-[var(--brand-maroon)] font-semibold text-sm flex items-center justify-center gap-2 hover:bg-[var(--brand-maroon)]/5 transition-all cursor-pointer"
              >
                <UserPlus className="w-4 h-4 text-[var(--brand-maroon)]" />
                Create New Account
              </button>
            </div>

            <p className="text-[11px] text-gray-400 mt-4">
              Your security &amp; privacy are protected with 256-bit encryption.
            </p>
          </div>
        </div>
      )}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
