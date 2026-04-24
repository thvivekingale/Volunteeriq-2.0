'use client';

import Link from 'next/link';

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-bg1 flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="flex items-center justify-center gap-2 mb-8">
          <span
            className="w-2 h-2 rounded-full animate-blink"
            style={{ background: 'var(--teal)' }}
          />
          <span className="text-[16px] font-bold tracking-tight text-text1">
            VolunteerIQ
          </span>
        </div>

        {/* Form card */}
        <div className="rounded-xl border border-border1 bg-bg2 p-6 shadow-lg">
          <h1 className="text-[18px] font-bold text-text1 mb-1">Welcome back</h1>
          <p className="text-[11px] text-text3 mb-6">Sign in to your coordination dashboard</p>

          <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
            {/* Email */}
            <div>
              <label htmlFor="login-email" className="block text-[10px] font-semibold uppercase tracking-wider text-text3 mb-1.5">
                Email
              </label>
              <input
                id="login-email"
                type="email"
                placeholder="coordinator@ngo.org"
                className="w-full h-10 px-3 rounded-lg text-[12px] bg-bg3 border border-border1 text-text1 placeholder:text-text4 focus:border-v-blue outline-none transition-colors"
              />
            </div>

            {/* Password */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor="login-password" className="text-[10px] font-semibold uppercase tracking-wider text-text3">
                  Password
                </label>
                <button type="button" className="text-[9px] font-medium text-v-blue hover:text-v-blue/80 transition-colors">
                  Forgot password?
                </button>
              </div>
              <input
                id="login-password"
                type="password"
                placeholder="••••••••"
                className="w-full h-10 px-3 rounded-lg text-[12px] bg-bg3 border border-border1 text-text1 placeholder:text-text4 focus:border-v-blue outline-none transition-colors"
              />
            </div>

            {/* Submit */}
            <Link
              href="/dashboard"
              className="flex items-center justify-center w-full h-10 rounded-lg text-[12px] font-bold text-white bg-v-blue hover:bg-v-blue/90 transition-all duration-200"
              style={{ boxShadow: 'var(--shadow-glow-blue)' }}
            >
              Sign In
            </Link>
          </form>

          <p className="text-center text-[10px] text-text3 mt-5">
            Don&apos;t have an account?{' '}
            <Link href="/register" className="font-semibold text-v-blue hover:text-v-blue/80 transition-colors">
              Register
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
