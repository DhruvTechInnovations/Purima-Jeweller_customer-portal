"use client";

import { useState, Suspense } from 'react';
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Mail, Lock, Smartphone, ArrowRight, EyeOff, Eye } from 'lucide-react';
import { useAuth } from "@/providers/AuthProvider";
import { authService } from "@/services/authService";
import { Button } from './ui/button';

function LoginContent() {
  const [loginMethod, setLoginMethod] = useState<'password' | 'otp'>('password');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const { login } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const returnTo = searchParams.get('returnTo');
  const [showPassword, setShowPassword] = useState(false);


  const handleLoginSuccess = (token: string, userData?: any) => {
    login(token, userData);
    if (returnTo) {
      router.push(decodeURIComponent(returnTo));
    } else {
      router.push("/");
    }
  };

  const handlePasswordLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const data = await authService.login({ email, password });
      const accessToken = data.accessToken || data.token;
      if (!accessToken) {
        setError('Login failed. Please check your credentials.');
        return;
      }
      handleLoginSuccess(accessToken, data.user);
    } catch (err: any) {
      const msg =
        err?.response?.data?.message ||
        err?.response?.data?.error ||
        'Invalid email or password. Please try again.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleOtpRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      // Trigger OTP send from backend
      await authService.login({ email });
      // setOtpSent(true);
    } catch (err: any) {
      const msg =
        err?.response?.data?.message ||
        err?.response?.data?.error ||
        'Failed to send OTP. Please try again.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleOtpLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const data = await authService.login({ phone, otp });
      const accessToken = data.accessToken || data.token;
      if (!accessToken) {
        setError('OTP verification failed. Please try again.');
        return;
      }
      handleLoginSuccess(accessToken, data.user);
    } catch (err: any) {
      const msg =
        err?.response?.data?.message ||
        err?.response?.data?.error ||
        'Invalid OTP. Please try again.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[var(--brand-ivory)] via-white to-[var(--brand-ivory)] flex items-center justify-center py-12 px-4">
      <div className="max-w-md w-full">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-[var(--brand-maroon)] to-[var(--brand-maroon)]/80 shadow-lg mb-4">
            <span className="font-['Playfair_Display'] font-bold text-2xl text-[var(--brand-gold-1)]"><img src='/images/logo.png'></img></span>
          </div>
          <h1 className="font-['Playfair_Display'] font-bold text-3xl text-[var(--brand-maroon)] mb-2">
            Welcome Back
          </h1>
          <p className="text-[var(--brand-maroon)]/70">
            Sign in to access your Purnima account
          </p>
          {returnTo && (
            <p className="text-xs text-[var(--brand-gold-1)] font-semibold mt-2 bg-[var(--brand-maroon)] px-3 py-1 rounded-full inline-block">
              Login to continue your previous action
            </p>
          )}
        </div>

        {/* Login Card */}
        <div className="bg-white rounded-3xl shadow-2xl p-8 border border-[var(--brand-maroon)]/10">
          {/* Login Method Toggle */}
          {/* <div className="flex items-center bg-[var(--brand-ivory)]/50 rounded-xl p-1 mb-8"> */}
          {/* <button
              onClick={() => setLoginMethod('password')}
              className={`flex-1 py-3 rounded-lg font-semibold transition-all ${loginMethod === 'password'
                ? 'bg-white text-[var(--brand-maroon)] shadow-md'
                : 'text-[var(--brand-maroon)]/60'
                }`}
            >
              Password
            </button> */}
          {/* <button
              onClick={() => setLoginMethod('otp')}
              className={`flex-1 py-3 rounded-lg font-semibold transition-all ${loginMethod === 'otp'
                ? 'bg-white text-[var(--brand-maroon)] shadow-md'
                : 'text-[var(--brand-maroon)]/60'
                }`}
            >
              OTP
            </button> */}
          {/* </div> */}

          {error && (
            <div className="mb-4 p-3 rounded-xl bg-red-50 text-red-600 text-xs font-semibold text-center border border-red-200">
              {error}
            </div>
          )}

          {/* Password Login Form */}
          {loginMethod === 'password' && (
            <form onSubmit={handlePasswordLogin} className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-[var(--brand-maroon)] mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--brand-maroon)]/40" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    className="w-full pl-12 pr-4 py-3.5 bg-[var(--brand-ivory)]/30 border border-[var(--brand-maroon)]/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--brand-gold-1)] focus:border-transparent transition-all"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-[var(--brand-maroon)] mb-2">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--brand-maroon)]/40" />
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-12 pr-4 py-3.5 bg-[var(--brand-ivory)]/30 border border-[var(--brand-maroon)]/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--brand-gold-1)] focus:border-transparent transition-all"
                    required
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8 hover:bg-transparent cursor-pointer"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4 text-gray-500" />
                    ) : (
                      <Eye className="h-4 w-4 text-gray-500" />
                    )}
                  </Button>
                </div>
              </div>

              <div className="flex items-center justify-between">
                {/* <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    className="w-4 h-4 text-[var(--brand-maroon)] rounded focus:ring-[var(--brand-gold-1)]"
                  />
                  <span className="text-sm text-[var(--brand-maroon)]/70">Remember me</span>
                </label> */}
                <Link href="/forgot-password" className="text-sm text-[var(--brand-maroon)] font-semibold hover:text-[var(--brand-gold-1)] transition-colors">
                  Forgot Password?
                </Link>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-[var(--brand-maroon)] to-[var(--brand-maroon)]/90 text-white py-4 rounded-xl font-semibold hover:shadow-lg transition-all flex items-center justify-center group disabled:opacity-60 cursor-pointer"
              >
                {loading ? "Signing in..." : "Sign In"}
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          )}

          {/* OTP Login Form */}
          {loginMethod === 'otp' && (
            <div className="space-y-6">
              {!otpSent ? (
                <form onSubmit={handleOtpRequest} className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold text-[var(--brand-maroon)] mb-2">
                      Mobile Number
                    </label>
                    <div className="relative">
                      <Smartphone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--brand-maroon)]/40" />
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98765 43210"
                        className="w-full pl-12 pr-4 py-3.5 bg-[var(--brand-ivory)]/30 border border-[var(--brand-maroon)]/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--brand-gold-1)] focus:border-transparent transition-all"
                        required
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-gradient-to-r from-[var(--brand-maroon)] to-[var(--brand-maroon)]/90 text-white py-4 rounded-xl font-semibold hover:shadow-lg transition-all cursor-pointer disabled:opacity-60"
                  >
                    {loading ? 'Sending...' : 'Send OTP'}
                  </button>
                </form>
              ) : (
                <form onSubmit={handleOtpLogin} className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold text-[var(--brand-maroon)] mb-2">
                      Enter OTP
                    </label>
                    <input
                      type="text"
                      value={otp}
                      onChange={(e) => setOtp(e.target.value)}
                      placeholder="6-digit OTP"
                      maxLength={6}
                      className="w-full px-4 py-3.5 bg-[var(--brand-ivory)]/30 border border-[var(--brand-maroon)]/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--brand-gold-1)] focus:border-transparent transition-all text-center text-2xl tracking-widest font-semibold"
                      required
                    />
                    <p className="text-sm text-[var(--brand-maroon)]/60 mt-2">
                      OTP sent to {phone}
                    </p>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-[var(--brand-maroon)] to-[var(--brand-maroon)]/90 text-white py-4 rounded-xl font-semibold hover:shadow-lg transition-all flex items-center justify-center group cursor-pointer"
                  >
                    Verify &amp; Sign In
                    <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </button>

                  <button
                    type="button"
                    onClick={() => setOtpSent(false)}
                    className="w-full text-[var(--brand-maroon)] font-semibold hover:text-[var(--brand-gold-1)] transition-colors cursor-pointer"
                  >
                    Change Number
                  </button>
                </form>
              )}
            </div>
          )}

          {/* Divider */}
          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-[var(--brand-maroon)]/10"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-white text-[var(--brand-maroon)]/60">
                Don&apos;t have an account?
              </span>
            </div>
          </div>

          {/* Register Link */}
          <Link
            href={`/register${returnTo ? `?returnTo=${encodeURIComponent(returnTo)}` : ''}`}
            className="block w-full text-center py-4 border-2 border-[var(--brand-gold-1)] text-[var(--brand-maroon)] rounded-xl font-semibold hover:bg-[var(--brand-gold-1)]/10 transition-all"
          >
            Create New Account
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function Login() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-[var(--brand-maroon)]">Loading...</div>}>
      <LoginContent />
    </Suspense>
  );
}
