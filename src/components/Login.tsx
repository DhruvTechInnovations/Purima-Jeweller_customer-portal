"use client";

import { useState } from 'react';
import Link from "next/link";
import { Mail, Lock, Smartphone, ArrowRight } from 'lucide-react';

export default function Login() {
  const [loginMethod, setLoginMethod] = useState<'password' | 'otp'>('password');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);

  const handlePasswordLogin = (e: React.FormEvent) => {
    e.preventDefault();
  };

  const handleOtpRequest = (e: React.FormEvent) => {
    e.preventDefault();
    setOtpSent(true);
  };

  const handleOtpLogin = (e: React.FormEvent) => {
    e.preventDefault();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[var(--brand-ivory)] via-white to-[var(--brand-ivory)] flex items-center justify-center py-12 px-4">
      <div className="max-w-md w-full">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-[var(--brand-maroon)] to-[var(--brand-maroon)]/80 shadow-lg mb-4">
            <span className="font-['Playfair_Display'] font-bold text-2xl text-[var(--brand-gold-1)]">PJ</span>
          </div>
          <h1 className="font-['Playfair_Display'] font-bold text-3xl text-[var(--brand-maroon)] mb-2">
            Welcome Back
          </h1>
          <p className="text-[var(--brand-maroon)]/70">
            Sign in to access your account
          </p>
        </div>

        {/* Login Card */}
        <div className="bg-white rounded-3xl shadow-2xl p-8 border border-[var(--brand-maroon)]/10">
          {/* Login Method Toggle */}
          <div className="flex items-center bg-[var(--brand-ivory)]/50 rounded-xl p-1 mb-8">
            <button
              onClick={() => setLoginMethod('password')}
              className={`flex-1 py-3 rounded-lg font-semibold transition-all ${
                loginMethod === 'password'
                  ? 'bg-white text-[var(--brand-maroon)] shadow-md'
                  : 'text-[var(--brand-maroon)]/60'
              }`}
            >
              Password
            </button>
            <button
              onClick={() => setLoginMethod('otp')}
              className={`flex-1 py-3 rounded-lg font-semibold transition-all ${
                loginMethod === 'otp'
                  ? 'bg-white text-[var(--brand-maroon)] shadow-md'
                  : 'text-[var(--brand-maroon)]/60'
              }`}
            >
              OTP
            </button>
          </div>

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
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-12 pr-4 py-3.5 bg-[var(--brand-ivory)]/30 border border-[var(--brand-maroon)]/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--brand-gold-1)] focus:border-transparent transition-all"
                    required
                  />
                </div>
              </div>

              <div className="flex items-center justify-between">
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    className="w-4 h-4 text-[var(--brand-maroon)] rounded focus:ring-[var(--brand-gold-1)]"
                  />
                  <span className="text-sm text-[var(--brand-maroon)]/70">Remember me</span>
                </label>
                <a href="#" className="text-sm text-[var(--brand-maroon)] font-semibold hover:text-[var(--brand-gold-1)] transition-colors">
                  Forgot Password?
                </a>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-[var(--brand-maroon)] to-[var(--brand-maroon)]/90 text-white py-4 rounded-xl font-semibold hover:shadow-lg transition-all flex items-center justify-center group"
              >
                Sign In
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
                    className="w-full bg-gradient-to-r from-[var(--brand-maroon)] to-[var(--brand-maroon)]/90 text-white py-4 rounded-xl font-semibold hover:shadow-lg transition-all"
                  >
                    Send OTP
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
                    className="w-full bg-gradient-to-r from-[var(--brand-maroon)] to-[var(--brand-maroon)]/90 text-white py-4 rounded-xl font-semibold hover:shadow-lg transition-all flex items-center justify-center group"
                  >
                    Verify & Sign In
                    <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </button>

                  <button
                    type="button"
                    onClick={() => setOtpSent(false)}
                    className="w-full text-[var(--brand-maroon)] font-semibold hover:text-[var(--brand-gold-1)] transition-colors"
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
            href="/register"
            className="block w-full text-center py-4 border-2 border-[var(--brand-gold-1)] text-[var(--brand-maroon)] rounded-xl font-semibold hover:bg-[var(--brand-gold-1)]/10 transition-all"
          >
            Create New Account
          </Link>
        </div>

        {/* App Download Note */}
        <div className="mt-8 text-center">
          <p className="text-sm text-[var(--brand-maroon)]/60 mb-3">
            Same credentials work on our mobile app
          </p>
          <button className="text-[var(--brand-maroon)] font-semibold hover:text-[var(--brand-gold-1)] transition-colors text-sm">
            Download Mobile App →
          </button>
        </div>
      </div>
    </div>
  );
}
