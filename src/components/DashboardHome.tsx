import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Cpu,
  Package,
  Sparkles,
  Terminal,
  TrendingUp,
  User,
  Users,
} from 'lucide-react';
import type {
  CommunityPost,
  Distro,
  ErrorTemplate,
  LearningModule,
  LinuxPackage,
  ModuleId,
  PopularCommand,
} from '../types';
import { TerminalBlock } from './TerminalBlock';

interface DashboardHomeProps {
  activeDistro: Distro;
  distros: Distro[];
  onSelectDistro: (id: string) => void;
  onNavigate: (module: ModuleId) => void;
  popularCommands: PopularCommand[];
  packages: LinuxPackage[];
  errorTemplates: ErrorTemplate[];
  communityPosts: CommunityPost[];
  learningModules: LearningModule[];
  onQuickPrompt: (prompt: string) => void;
  onQuickError: (sample: string) => void;
}

export function DashboardHome({
  activeDistro,
  distros,
  onSelectDistro,
  onNavigate,
  popularCommands,
  packages,
  errorTemplates,
  communityPosts,
  learningModules,
  onQuickPrompt,
  onQuickError,
}: DashboardHomeProps) {
  const recentPackages = packages.filter((p) => p.recent).slice(0, 4);
  const trendingErrors = errorTemplates.slice(0, 4);
  const latestPosts = communityPosts.slice(0, 3);

  const quickTools: {
    id: ModuleId;
    title: string;
    desc: string;
    icon: typeof Terminal;
    tag: string;
  }[] = [
    {
      id: 'commands',
      title: 'Command Generator',
      desc: 'Translate plain English into validated terminal commands.',
      icon: Terminal,
      tag: 'NLP + Rules',
    },
    {
      id: 'packages',
      title: 'Package Finder (LPF)',
      desc: 'Multi-select verified apps & export one-click installers.',
      icon: Package,
      tag: `${packages.length} Apps`,
    },
    {
      id: 'errors',
      title: 'Error Decoder',
      desc: 'Paste terminal errors to get root cause & step-by-step fixes.',
      icon: AlertTriangle,
      tag: 'Diagnostics',
    },
    {
      id: 'drivers',
      title: 'Driver Matrix',
      desc: 'NVIDIA, AMD, Intel, Wi-Fi & PipeWire setup per distro.',
      icon: Cpu,
      tag: 'Hardware',
    },
    {
      id: 'learning',
      title: 'Learning Center',
      desc: 'Beginner-to-pro interactive lessons, quizzes & cheat sheets.',
      icon: BookOpen,
      tag: `${learningModules.length} Tracks`,
    },
    {
      id: 'about',
      title: 'About Project',
      desc: 'Learn about Linux Buddy, creator Gowtham TB, and contact details.',
      icon: User,
      tag: 'Creator',
    },
  ];

  return (
    <div className="space-y-8 animate-fade-up">
      {/* Hero Banner */}
      <section className="relative overflow-hidden rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm sm:p-8 dark:border-neutral-800 dark:bg-neutral-900">
        <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-emerald-500/10 blur-3xl pointer-events-none" />
        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800 dark:border-emerald-800/60 dark:bg-emerald-950/60 dark:text-emerald-300">
              <Sparkles className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
              <span>One Linux. One Buddy. • Python-Powered Platform</span>
            </div>
            <h1 className="text-2xl font-extrabold tracking-tight text-neutral-950 sm:text-4xl dark:text-white">
              Your Centralized Linux Command, Package & Troubleshooting Hub
            </h1>
            <p className="text-sm leading-relaxed text-neutral-600 sm:text-base dark:text-neutral-300">
              Tailored live for <span className="font-semibold text-neutral-950 dark:text-white">{activeDistro.name}</span>{' '}
              ({activeDistro.packageManager.toUpperCase()}). Generate safe commands from plain English, bundle verified
              installers, decode cryptic terminal errors, and configure hardware drivers.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('commands')}
                className="inline-flex items-center gap-2 rounded-xl bg-neutral-950 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-neutral-800 active:scale-[0.99] cursor-pointer dark:bg-emerald-600 dark:hover:bg-emerald-500"
              >
                <Terminal className="h-4 w-4 text-emerald-400 dark:text-white" />
                <span>Launch Command Generator</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('packages')}
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700 active:scale-[0.99] cursor-pointer"
              >
                <Package className="h-4 w-4" />
                <span>Build Installer</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('errors')}
                className="inline-flex items-center gap-2 rounded-xl border border-neutral-300 bg-white px-4 py-2.5 text-sm font-semibold text-neutral-900 transition hover:border-emerald-600 hover:text-emerald-700 cursor-pointer dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-100"
              >
                <AlertTriangle className="h-4 w-4 text-emerald-600" />
                <span>Decode an Error</span>
              </button>
            </div>
          </div>

          {/* Active Distro Summary Card */}
          <div className="w-full shrink-0 rounded-xl border border-neutral-200 bg-neutral-50/90 p-4 lg:w-80 dark:border-neutral-800 dark:bg-neutral-950">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                Active Environment
              </span>
              <span className="rounded-md bg-neutral-950 px-2 py-0.5 font-mono text-[11px] font-semibold text-emerald-400">
                {activeDistro.badge}
              </span>
            </div>
            <div className="mt-2">
              <label htmlFor="hero-distro" className="sr-only">
                Select Linux Distribution
              </label>
              <select
                id="hero-distro"
                value={activeDistro.id}
                onChange={(e) => onSelectDistro(e.target.value)}
                className="w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm font-semibold text-neutral-950 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20 dark:border-neutral-700 dark:bg-neutral-900 dark:text-white"
              >
                {distros.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name} ({d.packageManager.toUpperCase()})
                  </option>
                ))}
              </select>
            </div>
            <p className="mt-2.5 text-xs text-neutral-600 dark:text-neutral-400">{activeDistro.tagline}</p>
            <div className="mt-3 grid grid-cols-2 gap-2 border-t border-neutral-200 pt-3 text-xs dark:border-neutral-800">
              <div>
                <span className="text-neutral-500">Release</span>
                <p className="font-medium text-neutral-900 dark:text-neutral-100">{activeDistro.releaseModel}</p>
              </div>
              <div>
                <span className="text-neutral-500">Skill Level</span>
                <p className="font-medium text-emerald-700 dark:text-emerald-400">{activeDistro.beginnerLevel}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Access Tools Grid */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-neutral-950 dark:text-white">Quick Access Toolkit</h2>
            <p className="text-xs text-neutral-500 dark:text-neutral-400">
              Every essential Linux workflow in one unified workspace
            </p>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {quickTools.map((tool) => {
            const Icon = tool.icon;
            return (
              <button
                key={tool.id}
                type="button"
                onClick={() => onNavigate(tool.id)}
                className="group flex flex-col justify-between rounded-xl border border-neutral-200 bg-white p-5 text-left transition hover:-translate-y-0.5 hover:border-emerald-600 hover:shadow-md cursor-pointer dark:border-neutral-800 dark:bg-neutral-900 dark:hover:border-emerald-500"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-neutral-950 text-emerald-400 transition group-hover:bg-emerald-600 group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="rounded-full border border-neutral-200 bg-neutral-50 px-2.5 py-0.5 text-[11px] font-semibold text-neutral-700 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-300">
                      {tool.tag}
                    </span>
                  </div>
                  <h3 className="mt-4 text-base font-bold text-neutral-950 dark:text-white">{tool.title}</h3>
                  <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">{tool.desc}</p>
                </div>
                <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                  <span>Open module</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Popular Commands + Try a Prompt */}
      <section className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div className="min-w-0 rounded-2xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-neutral-950 dark:text-white">
                Popular Commands for {activeDistro.name}
              </h2>
              <p className="text-xs text-neutral-500">Auto-adapted to {activeDistro.packageManager.toUpperCase()}</p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('commands')}
              className="text-xs font-semibold text-emerald-700 hover:underline cursor-pointer dark:text-emerald-400"
            >
              Custom command →
            </button>
          </div>
          <div className="space-y-3.5">
            {popularCommands.slice(0, 4).map((item) => {
              const cmd = item.byDistro[activeDistro.id] || item.byDistro.all || '';
              return (
                <div key={item.title} className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">{item.title}</span>
                    <span className="text-xs text-neutral-500">{item.description}</span>
                  </div>
                  <TerminalBlock code={cmd} label={activeDistro.packageManager} compact />
                </div>
              );
            })}
          </div>
        </div>

        {/* Recently Added Software + Quick NLP Prompts */}
        <div className="min-w-0 space-y-6">
          <div className="rounded-2xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h2 className="text-base font-bold text-neutral-950 dark:text-white">Recently Added Software</h2>
                <p className="text-xs text-neutral-500">Verified packages ready for one-click installer bundling</p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('packages')}
                className="text-xs font-semibold text-emerald-700 hover:underline cursor-pointer dark:text-emerald-400"
              >
                Browse all →
              </button>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {recentPackages.map((pkg) => (
                <button
                  key={pkg.id}
                  type="button"
                  onClick={() => onNavigate('packages')}
                  className="rounded-xl border border-neutral-200 bg-neutral-50/70 p-3.5 text-left transition hover:border-emerald-600 hover:bg-emerald-50/40 cursor-pointer dark:border-neutral-800 dark:bg-neutral-950"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-neutral-950 dark:text-white">{pkg.name}</span>
                    <span className="rounded bg-emerald-600/10 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-700 dark:text-emerald-400">
                      {pkg.category.split(' ')[0]}
                    </span>
                  </div>
                  <p className="mt-1 line-clamp-2 text-xs text-neutral-600 dark:text-neutral-400">{pkg.description}</p>
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900">
            <h2 className="text-base font-bold text-neutral-950 dark:text-white">Instant Command Shortcuts</h2>
            <p className="mt-0.5 text-xs text-neutral-500">Click any English instruction to generate it immediately</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {[
                'Install VLC, Git and Python on Fedora.',
                'Check open listening ports',
                'Find large files taking up disk space',
                'Generate an Ed25519 SSH key',
              ].map((sample) => (
                <button
                  key={sample}
                  type="button"
                  onClick={() => onQuickPrompt(sample)}
                  className="rounded-lg border border-neutral-300 bg-white px-3 py-1.5 text-xs font-medium text-neutral-800 transition hover:border-emerald-600 hover:bg-neutral-950 hover:text-white cursor-pointer dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-200"
                >
                  “{sample}”
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Trending Troubleshooting + Community + Learning */}
      <section className="grid gap-6 lg:grid-cols-3">
        {/* Trending Errors */}
        <div className="rounded-2xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-emerald-600" />
              <h2 className="text-base font-bold text-neutral-950 dark:text-white">Trending Fixes</h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('errors')}
              className="text-xs font-semibold text-emerald-700 hover:underline cursor-pointer dark:text-emerald-400"
            >
              Decoder →
            </button>
          </div>
          <div className="space-y-2.5">
            {trendingErrors.map((err) => (
              <button
                key={err.id}
                type="button"
                onClick={() => onQuickError(err.sampleInput)}
                className="w-full rounded-xl border border-neutral-200 p-3 text-left transition hover:border-emerald-600 cursor-pointer dark:border-neutral-800"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">{err.title}</span>
                  <span className="rounded-full bg-neutral-950 px-2 py-0.5 text-[10px] font-semibold uppercase text-emerald-400">
                    {err.severity}
                  </span>
                </div>
                <p className="mt-1 truncate font-mono text-[11px] text-neutral-500">{err.sampleInput}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Latest Community Posts */}
        <div className="rounded-2xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4 text-emerald-600" />
              <h2 className="text-base font-bold text-neutral-950 dark:text-white">Latest Community Posts</h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('community')}
              className="text-xs font-semibold text-emerald-700 hover:underline cursor-pointer dark:text-emerald-400"
            >
              View all →
            </button>
          </div>
          <div className="space-y-2.5">
            {latestPosts.map((post) => (
              <button
                key={post.id}
                type="button"
                onClick={() => onNavigate('community')}
                className="w-full rounded-xl border border-neutral-200 p-3 text-left transition hover:border-emerald-600 cursor-pointer dark:border-neutral-800"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">{post.title}</span>
                  <span className="shrink-0 rounded bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400">
                    ▲ {post.votes}
                  </span>
                </div>
                <p className="mt-1 text-xs text-neutral-500">
                  by @{post.author} • {post.category}
                </p>
              </button>
            ))}
          </div>
        </div>

        {/* Learning Quick Links */}
        <div className="rounded-2xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-emerald-600" />
              <h2 className="text-base font-bold text-neutral-950 dark:text-white">Learning Resources</h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('learning')}
              className="text-xs font-semibold text-emerald-700 hover:underline cursor-pointer dark:text-emerald-400"
            >
              Start learning →
            </button>
          </div>
          <div className="space-y-2.5">
            {learningModules.slice(0, 4).map((mod) => (
              <button
                key={mod.id}
                type="button"
                onClick={() => onNavigate('learning')}
                className="w-full rounded-xl border border-neutral-200 p-3 text-left transition hover:border-emerald-600 cursor-pointer dark:border-neutral-800"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">{mod.title}</span>
                  <span className="text-[11px] font-medium text-emerald-700 dark:text-emerald-400">{mod.duration}</span>
                </div>
                <p className="mt-0.5 text-xs text-neutral-500">{mod.level}</p>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
