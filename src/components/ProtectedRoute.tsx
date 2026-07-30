"use client";

import React, { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useAuth } from "@/providers/AuthProvider";
import { Loader2, Lock } from "lucide-react";

interface ProtectedRouteProps {
  children: React.ReactNode;
}

export default function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { isAuthenticated, isLoading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      const returnUrl = encodeURIComponent(pathname);
      router.replace(`/login?returnTo=${returnUrl}`);
    }
  }, [isLoading, isAuthenticated, router, pathname]);

  if (isLoading) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center p-6 text-center">
        <div className="w-16 h-16 rounded-2xl bg-[var(--brand-maroon)]/5 flex items-center justify-center mb-4 border border-[var(--brand-maroon)]/10">
          <Loader2 className="w-8 h-8 animate-spin text-[var(--brand-maroon)]" />
        </div>
        <h3 className="text-base font-semibold text-[var(--brand-maroon)] mb-1">
          Verifying Account Session
        </h3>
        <p className="text-xs text-gray-500 max-w-xs">
          Please wait while we securely validate your credentials…
        </p>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center p-6 text-center">
        <div className="w-16 h-16 rounded-2xl bg-amber-50 flex items-center justify-center mb-4 border border-amber-200 text-amber-700">
          <Lock className="w-8 h-8" />
        </div>
        <h3 className="text-base font-semibold text-gray-800 mb-1">
          Redirecting to Login…
        </h3>
        <p className="text-xs text-gray-500">
          You must be logged in to view this page.
        </p>
      </div>
    );
  }

  return <>{children}</>;
}
