'use client';

import { useState } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

type Role = 'coordinator' | 'volunteer';

function PasswordStrength({ password }: { password: string }) {
  const getStrength = (p: string) => {
    let score = 0;
    if (p.length >= 8) score++;
    if (/[A-Z]/.test(p)) score++;
    if (/[0-9]/.test(p)) score++;
    if (/[^A-Za-z0-9]/.test(p)) score++;
    return score;
  };

  const strength = getStrength(password);
  const labels = ['Weak', 'Fair', 'Good', 'Strong'];
  const colors = ['var(--red)', 'var(--orange)', 'var(--green)', 'var(--teal)'];

  if (!password) return null;

  return (
    <div className="mt-1.5">
      <div className="flex gap-1 mb-0.5">
        {[0, 1, 2, 3].map(i => (
          <div
            key={i}
            className="flex-1 h-[2px] rounded-full transition-colors duration-300"
            style={{
              background: i < strength ? colors[strength - 1] : 'var(--border1)',
            }}
          />
        ))}
      </div>
      <span className="text-[8px] font-medium" style={{ color: colors[strength - 1] || 'var(--text4)' }}>
        {strength > 0 ? labels[strength - 1] : ''}
      </span>
    </div>
  );
}

export default function RegisterPage() {
  const [role, setRole] = useState<Role>('coordinator');
  const [password, setPassword] = useState('');

  return (
    <div className="min-h-screen bg-bg1 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-lg">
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
          <h1 className="text-[18px] font-bold text-text1 mb-1">Create account</h1>
          <p className="text-[11px] text-text3 mb-6">Join the volunteer coordination network</p>

          {/* Role toggle */}
          <div className="flex rounded-lg bg-bg3 border border-border1 p-0.5 mb-6">
            {(['coordinator', 'volunteer'] as Role[]).map(r => (
              <button
                key={r}
                onClick={() => setRole(r)}
                className={cn(
                  'flex-1 py-2 rounded-md text-[11px] font-semibold capitalize transition-all duration-200',
                  role === r
                    ? 'bg-v-blue text-white shadow-sm'
                    : 'text-text3 hover:text-text2'
                )}
              >
                {r}
              </button>
            ))}
          </div>

          <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
            {/* Name */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="first-name" className="block text-[10px] font-semibold uppercase tracking-wider text-text3 mb-1.5">
                  First Name
                </label>
                <input
                  id="first-name"
                  type="text"
                  placeholder="Sunil"
                  className="w-full h-10 px-3 rounded-lg text-[12px] bg-bg3 border border-border1 text-text1 placeholder:text-text4 focus:border-v-blue outline-none transition-colors"
                />
              </div>
              <div>
                <label htmlFor="last-name" className="block text-[10px] font-semibold uppercase tracking-wider text-text3 mb-1.5">
                  Last Name
                </label>
                <input
                  id="last-name"
                  type="text"
                  placeholder="Kale"
                  className="w-full h-10 px-3 rounded-lg text-[12px] bg-bg3 border border-border1 text-text1 placeholder:text-text4 focus:border-v-blue outline-none transition-colors"
                />
              </div>
            </div>

            {/* Org name (coordinator only) */}
            {role === 'coordinator' && (
              <div>
                <label htmlFor="org-name" className="block text-[10px] font-semibold uppercase tracking-wider text-text3 mb-1.5">
                  Organization Name
                </label>
                <input
                  id="org-name"
                  type="text"
                  placeholder="Maharashtra Relief Network"
                  className="w-full h-10 px-3 rounded-lg text-[12px] bg-bg3 border border-border1 text-text1 placeholder:text-text4 focus:border-v-blue outline-none transition-colors"
                />
              </div>
            )}

            {/* Email */}
            <div>
              <label htmlFor="reg-email" className="block text-[10px] font-semibold uppercase tracking-wider text-text3 mb-1.5">
                Email
              </label>
              <input
                id="reg-email"
                type="email"
                placeholder="you@organization.org"
                className="w-full h-10 px-3 rounded-lg text-[12px] bg-bg3 border border-border1 text-text1 placeholder:text-text4 focus:border-v-blue outline-none transition-colors"
              />
            </div>

            {/* Phone */}
            <div>
              <label htmlFor="phone" className="block text-[10px] font-semibold uppercase tracking-wider text-text3 mb-1.5">
                Phone
              </label>
              <input
                id="phone"
                type="tel"
                placeholder="+91 98765 43210"
                className="w-full h-10 px-3 rounded-lg text-[12px] bg-bg3 border border-border1 text-text1 placeholder:text-text4 focus:border-v-blue outline-none transition-colors"
              />
            </div>

            {/* Password */}
            <div>
              <label htmlFor="reg-password" className="block text-[10px] font-semibold uppercase tracking-wider text-text3 mb-1.5">
                Password
              </label>
              <input
                id="reg-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full h-10 px-3 rounded-lg text-[12px] bg-bg3 border border-border1 text-text1 placeholder:text-text4 focus:border-v-blue outline-none transition-colors"
              />
              <PasswordStrength password={password} />
            </div>

            {/* Submit */}
            <Link
              href="/dashboard"
              className="flex items-center justify-center w-full h-10 rounded-lg text-[12px] font-bold text-white bg-v-blue hover:bg-v-blue/90 transition-all duration-200"
              style={{ boxShadow: 'var(--shadow-glow-blue)' }}
            >
              Create Account
            </Link>
          </form>

          <p className="text-center text-[10px] text-text3 mt-5">
            Already have an account?{' '}
            <Link href="/login" className="font-semibold text-v-blue hover:text-v-blue/80 transition-colors">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
