import Link from 'next/link';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-bg1 flex flex-col">
      {/* Hero Section */}
      <header className="relative overflow-hidden">
        {/* Gradient overlay */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 60% 50% at 50% 0%, rgba(79, 70, 229, 0.04) 0%, transparent 60%), radial-gradient(ellipse 40% 40% at 80% 20%, rgba(13, 148, 136, 0.03) 0%, transparent 50%)',
          }}
        />

        {/* Nav */}
        <nav className="relative flex items-center justify-between px-6 md:px-12 py-4 border-b border-border1">
          <div className="flex items-center gap-2">
            <span
              className="w-2 h-2 rounded-full animate-blink"
              style={{ background: 'var(--teal)' }}
            />
            <span className="text-[14px] font-bold tracking-tight text-text1">
              VolunteerIQ
            </span>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="px-4 py-2 text-[11px] font-semibold text-text2 hover:text-text1 transition-colors"
            >
              Sign In
            </Link>
            <Link
              href="/register"
              className="px-4 py-2 rounded-lg text-[11px] font-semibold text-white bg-v-blue hover:bg-v-blue/90 transition-colors"
            >
              Get Started
            </Link>
          </div>
        </nav>

        {/* Hero content */}
        <div className="relative max-w-3xl mx-auto px-6 pt-20 pb-24 text-center">
          {/* Tag */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-bg3 border border-border1 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-v-teal" />
            <span className="text-[10px] font-medium text-text2">
              Smart Resource Allocation · Google Solution Challenge
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-text1 leading-tight mb-4 tracking-tight">
            Intelligent Volunteer
            <br />
            <span style={{ color: 'var(--teal)' }}>Coordination</span>
          </h1>

          <p className="text-[14px] sm:text-base text-text2 max-w-lg mx-auto leading-relaxed mb-8">
            AI-powered disaster relief platform that parses field reports,
            scores urgency, and matches the right volunteers to critical needs — in real time.
          </p>

          <div className="flex items-center justify-center gap-3">
            <Link
              href="/dashboard"
              className="px-6 py-3 rounded-lg text-[12px] font-bold text-white bg-v-blue hover:bg-v-blue/90 transition-all duration-200 shadow-lg"
              style={{ boxShadow: 'var(--shadow-glow-blue)' }}
            >
              Open Dashboard →
            </Link>
            <Link
              href="/register"
              className="px-6 py-3 rounded-lg text-[12px] font-bold text-text2 bg-bg3 border border-border2 hover:border-border3 hover:text-text1 transition-all duration-200"
            >
              Register NGO
            </Link>
          </div>
        </div>
      </header>

      {/* Stats Strip */}
      <section className="border-y border-border1 bg-bg2">
        <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-border1">
          {[
            { value: '2,400+', label: 'Volunteers Deployed', color: 'var(--teal)' },
            { value: '180+', label: 'Needs Resolved', color: 'var(--green)' },
            { value: '< 8 min', label: 'Avg Response Time', color: 'var(--blue)' },
          ].map(({ value, label, color }) => (
            <div key={label} className="flex flex-col items-center py-6 px-4">
              <span
                className="text-2xl font-bold font-mono"
                style={{ color }}
              >
                {value}
              </span>
              <span className="text-[10px] font-medium uppercase tracking-wider text-text3 mt-1">
                {label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="max-w-4xl mx-auto px-6 py-20">
        <h2 className="text-center text-xl font-bold text-text1 mb-2">How It Works</h2>
        <p className="text-center text-[12px] text-text3 mb-12">Three steps from field report to deployed volunteer</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              step: '01',
              title: 'Report',
              desc: 'Field coordinators submit raw SMS or voice-transcribed reports from disaster zones.',
              color: 'var(--blue)',
            },
            {
              step: '02',
              title: 'Parse & Score',
              desc: 'Gemini AI extracts location, type, urgency, and generates a prioritization score.',
              color: 'var(--teal)',
            },
            {
              step: '03',
              title: 'Match & Deploy',
              desc: 'Volunteers are matched by skills, proximity, and availability — assigned in one click.',
              color: 'var(--green)',
            },
          ].map(({ step, title, desc, color }) => (
            <div
              key={step}
              className="group p-6 rounded-xl border border-border1 bg-bg2 hover:border-border3 hover:bg-bg3/50 transition-all duration-300 hover:shadow-md"
            >
              <span
                className="inline-block text-[28px] font-bold font-mono mb-3"
                style={{ color, opacity: 0.25 }}
              >
                {step}
              </span>
              <h3 className="text-[14px] font-bold text-text1 mb-2">{title}</h3>
              <p className="text-[11px] text-text3 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto border-t border-border1 bg-bg2">
        <div className="max-w-4xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-v-teal" />
            <span className="text-[11px] font-semibold text-text2">VolunteerIQ</span>
          </div>
          <p className="text-[10px] text-text4">
            Built for Google Solution Challenge 2025 · Open Source
          </p>
        </div>
      </footer>
    </div>
  );
}
