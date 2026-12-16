import { Award, BookOpen, Code2, GraduationCap, Mail, MapPin, ShieldCheck, Terminal, User } from 'lucide-react';
import type { Distro } from '../types';

interface AboutPageProps {
  distros: Distro[];
  packageCount: number;
}

export function AboutPage({ distros, packageCount }: AboutPageProps) {
  return (
    <div className="min-w-0 space-y-6 animate-fade-up">
      {/* Hero / Author Card */}
      <section className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm sm:p-8 dark:border-neutral-800 dark:bg-neutral-900">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800 dark:border-emerald-800/60 dark:bg-emerald-950/60 dark:text-emerald-300">
              <User className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
              <span>About This Project &amp; Creator</span>
            </div>
            <h1 className="text-2xl font-extrabold tracking-tight text-neutral-950 sm:text-3xl dark:text-white">
              Linux Buddy — One Linux. One Buddy.
            </h1>
            <p className="text-sm leading-relaxed text-neutral-600 sm:text-base dark:text-neutral-300">
              <span className="font-semibold text-neutral-950 dark:text-white">Linux Buddy</span> is my centralized
              Linux support web application designed to make Linux effortless for beginners and fast for experienced
              users. It brings together plain-English terminal command generation, multi-app package bundling with
              one-click native installers, terminal error decoding, hardware driver guidance, and structured Linux
              learning in one clean dashboard.
            </p>
          </div>

          {/* Creator Badge Card */}
          <div className="w-full shrink-0 rounded-2xl border border-neutral-900 bg-neutral-950 p-5 text-white shadow-sm lg:w-88">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-lg font-extrabold text-white">
                GT
              </div>
              <div className="min-w-0">
                <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400">
                  Project Creator
                </span>
                <h2 className="truncate text-lg font-extrabold text-white">Gowtham TB</h2>
              </div>
            </div>
            <div className="mt-4 space-y-2.5 border-t border-neutral-800 pt-4 text-xs text-neutral-300">
              <div className="flex items-start gap-2.5">
                <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                <span>
                  Student of <strong className="text-white">Sridevi Arts and Science College</strong>
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                <span>Krishnapuram, Ponneri</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Terminal className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                <span>Built with Python (Flask) &amp; React + TypeScript</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Who I Am & Contact Details */}
      <section className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div className="min-w-0 rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
          <div className="flex items-center gap-2">
            <Award className="h-5 w-5 text-emerald-600" />
            <h2 className="text-lg font-bold text-neutral-950 dark:text-white">Who I Am</h2>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
            I am <strong className="text-neutral-950 dark:text-white">Gowtham TB</strong>, a student at{' '}
            <strong className="text-neutral-950 dark:text-white">Sridevi Arts and Science College</strong> in{' '}
            <strong className="text-neutral-950 dark:text-white">Krishnapuram, Ponneri</strong>. I created Linux Buddy
            to help students, developers, and newcomers switch to Linux confidently—without getting stuck on package
            manager differences, cryptic terminal errors, or complex setup steps.
          </p>

          <div className="mt-5 grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-3.5 dark:border-neutral-800 dark:bg-neutral-950">
              <span className="text-[11px] font-bold uppercase tracking-wider text-neutral-500">
                Supported Distros
              </span>
              <p className="mt-1 text-2xl font-extrabold text-neutral-950 dark:text-white">{distros.length}</p>
              <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">APT, DNF, Pacman, Zypper</p>
            </div>
            <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-3.5 dark:border-neutral-800 dark:bg-neutral-950">
              <span className="text-[11px] font-bold uppercase tracking-wider text-neutral-500">
                Verified Packages
              </span>
              <p className="mt-1 text-2xl font-extrabold text-neutral-950 dark:text-white">{packageCount}+</p>
              <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">Native, Flatpak, .deb &amp; .run</p>
            </div>
          </div>
        </div>

        {/* Contact Details */}
        <div className="min-w-0 rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
          <div className="flex items-center gap-2">
            <Mail className="h-5 w-5 text-emerald-600" />
            <h2 className="text-lg font-bold text-neutral-950 dark:text-white">Contact Details</h2>
          </div>
          <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">
            Academic &amp; project identification details for Linux Buddy:
          </p>

          <dl className="mt-4 space-y-3">
            <div className="rounded-xl border border-neutral-200 bg-neutral-50/80 px-4 py-3 dark:border-neutral-800 dark:bg-neutral-950">
              <dt className="text-[11px] font-bold uppercase tracking-wider text-neutral-500">Name</dt>
              <dd className="mt-0.5 text-sm font-bold text-neutral-950 dark:text-white">Gowtham TB</dd>
            </div>
            <div className="rounded-xl border border-neutral-200 bg-neutral-50/80 px-4 py-3 dark:border-neutral-800 dark:bg-neutral-950">
              <dt className="text-[11px] font-bold uppercase tracking-wider text-neutral-500">College / Institution</dt>
              <dd className="mt-0.5 text-sm font-bold text-neutral-950 dark:text-white">
                Sridevi Arts and Science College
              </dd>
            </div>
            <div className="rounded-xl border border-neutral-200 bg-neutral-50/80 px-4 py-3 dark:border-neutral-800 dark:bg-neutral-950">
              <dt className="text-[11px] font-bold uppercase tracking-wider text-neutral-500">Address / Location</dt>
              <dd className="mt-0.5 text-sm font-bold text-neutral-950 dark:text-white">Krishnapuram, Ponneri</dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Project Architecture Highlights */}
      <section className="grid gap-4 sm:grid-cols-3">
        {[
          {
            icon: Code2,
            title: 'Python + React Architecture',
            desc: 'Powered by a Python Flask backend API and a responsive React + TypeScript + Tailwind CSS interface.',
          },
          {
            icon: ShieldCheck,
            title: 'Verified Linux Packages',
            desc: 'Generates validated commands and one-click .run, .deb, .zip, and .sh installers using official repositories.',
          },
          {
            icon: BookOpen,
            title: 'Built for Beginners & Pros',
            desc: 'Includes interactive learning tracks, terminal error diagnostics, driver matrices, and community guides.',
          },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm dark:border-neutral-800 dark:bg-neutral-900"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-neutral-950 text-emerald-400">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-3 text-base font-bold text-neutral-950 dark:text-white">{item.title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">{item.desc}</p>
            </div>
          );
        })}
      </section>
    </div>
  );
}

