import {
  AlertTriangle,
  BookOpen,
  Cpu,
  Home,
  Menu,
  Moon,
  Package,
  RefreshCw,
  Search,
  Sun,
  Terminal,
  User,
  Users,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { api } from './localEngine';
import { AboutPage } from './components/AboutPage';
import { BuddyBot } from './components/BuddyBot';
import { CommandGenerator } from './components/CommandGenerator';
import { CommunityHub } from './components/CommunityHub';
import { DashboardHome } from './components/DashboardHome';
import { DriverCompatibility } from './components/DriverCompatibility';
import { ErrorDecoder } from './components/ErrorDecoder';
import { LearningCenter } from './components/LearningCenter';
import { NotFoundPage } from './components/NotFoundPage';
import { PackageFinder } from './components/PackageFinder';
import { PageLoader } from './components/PageLoader';
import { useToast } from './components/ToastProvider';
import type { BootstrapData, CommunityPost, LinuxPackage, ModuleId, SearchResultItem } from './types';

const NAV_ITEMS: { id: ModuleId; label: string; path: string; icon: typeof Home }[] = [
  { id: 'dashboard', label: 'Dashboard', path: '/', icon: Home },
  { id: 'commands', label: 'Command Generator', path: '/commands', icon: Terminal },
  { id: 'packages', label: 'Package Finder', path: '/packages', icon: Package },
  { id: 'errors', label: 'Error Decoder', path: '/errors', icon: AlertTriangle },
  { id: 'drivers', label: 'Driver Matrix', path: '/drivers', icon: Cpu },
  { id: 'learning', label: 'Learning Center', path: '/learning', icon: BookOpen },
  { id: 'community', label: 'Community KB', path: '/community', icon: Users },
  { id: 'about', label: 'About', path: '/about', icon: User },
];

const PATH_TO_MODULE: Record<string, ModuleId> = {
  '/': 'dashboard',
  '/dashboard': 'dashboard',
  '/commands': 'commands',
  '/packages': 'packages',
  '/errors': 'errors',
  '/drivers': 'drivers',
  '/learning': 'learning',
  '/community': 'community',
  '/about': 'about',
};

function resolveInitialRoute(): { module: ModuleId; notFoundPath: string | null } {
  if (typeof window === 'undefined') return { module: 'dashboard', notFoundPath: null };
  const clean = window.location.pathname.replace(/\/+$/, '') || '/';
  const matched = PATH_TO_MODULE[clean];
  if (matched) return { module: matched, notFoundPath: null };
  return { module: 'dashboard', notFoundPath: window.location.pathname };
}

export function App() {
  const initialRoute = useMemo(() => resolveInitialRoute(), []);
  const [data, setData] = useState<BootstrapData | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [activeModule, setActiveModule] = useState<ModuleId>(initialRoute.module);
  const [notFoundPath, setNotFoundPath] = useState<string | null>(initialRoute.notFoundPath);
  const [routeSwitching, setRouteSwitching] = useState(false);

  const [activeDistroId, setActiveDistroId] = useState<string>(() => {
    try {
      return localStorage.getItem('linux_buddy_distro') || 'ubuntu';
    } catch {
      return 'ubuntu';
    }
  });
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      return localStorage.getItem('linux_buddy_theme_v2') === 'dark';
    } catch {
      return false;
    }
  });

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [quickPrompt, setQuickPrompt] = useState<string | undefined>(undefined);
  const [quickError, setQuickError] = useState<string | undefined>(undefined);

  // Global search
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<SearchResultItem[]>([]);
  const [searchOpen, setSearchOpen] = useState(false);
  const searchRef = useRef<HTMLInputElement>(null);
  const { notify } = useToast();

  const loadBootstrap = async () => {
    setLoading(true);
    setLoadError(null);
    const started = Date.now();
    try {
      const res = await api.bootstrap();
      const elapsed = Date.now() - started;
      if (elapsed < 600) {
        await new Promise((resolve) => setTimeout(resolve, 600 - elapsed));
      }
      setData(res);
    } catch (err) {
      setLoadError(err instanceof Error ? err.message : 'Unable to reach Python backend.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadBootstrap();
  }, []);

  useEffect(() => {
    const onPopState = () => {
      const next = resolveInitialRoute();
      setActiveModule(next.module);
      setNotFoundPath(next.notFoundPath);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    try {
      localStorage.setItem('linux_buddy_theme_v2', darkMode ? 'dark' : 'light');
    } catch {
      // ignore
    }
  }, [darkMode]);

  useEffect(() => {
    try {
      localStorage.setItem('linux_buddy_distro', activeDistroId);
    } catch {
      // ignore
    }
  }, [activeDistroId]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        searchRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    const q = searchQuery.trim();
    if (!q) {
      setSearchResults([]);
      return;
    }
    const timer = setTimeout(() => {
      api
        .search(q, activeDistroId)
        .then((res) => {
          setSearchResults(res.results);
          setSearchOpen(true);
        })
        .catch(() => setSearchResults([]));
    }, 180);
    return () => clearTimeout(timer);
  }, [searchQuery, activeDistroId]);

  const activeDistro = useMemo(() => {
    if (!data) return null;
    return data.distros.find((d) => d.id === activeDistroId) || data.distros[0];
  }, [data, activeDistroId]);

  const navigate = (mod: ModuleId) => {
    const targetItem = NAV_ITEMS.find((n) => n.id === mod);
    if (targetItem && window.location.pathname !== targetItem.path) {
      window.history.pushState({}, '', targetItem.path);
    }
    setNotFoundPath(null);
    setRouteSwitching(true);
    setActiveModule(mod);
    setMobileMenuOpen(false);
    setSearchOpen(false);
    setTimeout(() => setRouteSwitching(false), 260);
  };

  const handleDistroChange = (newId: string) => {
    setActiveDistroId(newId);
    const d = data?.distros.find((x) => x.id === newId);
    if (d) {
      notify('info', `Switched to ${d.name}`, `Commands & packages adapted to ${d.packageManager.toUpperCase()}.`);
    }
  };

  if (loading) {
    return <PageLoader message="Initializing Linux Buddy workspace..." />;
  }

  if (loadError || !data || !activeDistro) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-white p-6 text-neutral-950 dark:bg-neutral-950 dark:text-white">
        <div className="animate-error-shake max-w-md rounded-2xl border-2 border-red-400 bg-white p-6 text-center shadow-lg dark:border-red-800 dark:bg-neutral-900">
          <AlertTriangle className="mx-auto h-10 w-10 text-red-600" />
          <h1 className="mt-3 text-lg font-bold">Backend Connection Error</h1>
          <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
            {loadError || 'Unable to load Linux Buddy data from the Python server.'}
          </p>
          <button
            type="button"
            onClick={() => void loadBootstrap()}
            className="mt-4 inline-flex items-center gap-2 rounded-xl bg-neutral-950 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700 cursor-pointer"
          >
            <RefreshCw className="h-4 w-4" />
            <span>Retry Connection</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen overflow-x-hidden bg-white text-neutral-950 transition-colors dark:bg-neutral-950 dark:text-neutral-100">
      {/* Top Route Loading Progress Bar */}
      {routeSwitching && (
        <div className="fixed left-0 right-0 top-0 z-50 h-1 overflow-hidden bg-emerald-100">
          <div className="animate-boot-sweep h-full w-1/3 bg-emerald-600" />
        </div>
      )}

      {/* Mobile Sidebar Overlay */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-xs lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col justify-between border-r border-neutral-200 bg-white transition-transform duration-200 lg:translate-x-0 dark:border-neutral-800 dark:bg-neutral-900 ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="overflow-y-auto">
          {/* Brand */}
          <div className="flex items-center justify-between border-b border-neutral-200 px-5 py-4 dark:border-neutral-800">
            <button
              type="button"
              onClick={() => navigate('dashboard')}
              className="flex items-center gap-3 text-left cursor-pointer"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-neutral-950 text-emerald-400 shadow-sm">
                <Terminal className="h-5 w-5" />
              </div>
              <div>
                <div className="text-base font-extrabold tracking-tight text-neutral-950 dark:text-white">
                  Linux <span className="text-emerald-600">Buddy</span>
                </div>
                <div className="text-[11px] font-medium text-neutral-500">One Linux. One Buddy.</div>
              </div>
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-lg p-1.5 text-neutral-500 hover:bg-neutral-100 lg:hidden cursor-pointer"
              aria-label="Close navigation"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Navigation */}
          <nav className="space-y-1 p-3.5">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = !notFoundPath && activeModule === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigate(item.id)}
                  className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition cursor-pointer ${
                    isActive
                      ? 'bg-neutral-950 text-white shadow-sm dark:bg-emerald-600'
                      : 'text-neutral-700 hover:bg-emerald-50 hover:text-emerald-900 dark:text-neutral-300 dark:hover:bg-neutral-800'
                  }`}
                >
                  <Icon
                    className={`h-4 w-4 shrink-0 ${
                      isActive ? 'text-emerald-400 dark:text-white' : 'text-neutral-500'
                    }`}
                  />
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Creator Footer */}
        <div className="border-t border-neutral-200 p-4 dark:border-neutral-800">
          <button
            type="button"
            onClick={() => navigate('about')}
            className="w-full rounded-xl border border-neutral-200 bg-neutral-50/80 p-3 text-left transition hover:border-emerald-600 cursor-pointer dark:border-neutral-800 dark:bg-neutral-950"
          >
            <p className="text-xs font-bold text-neutral-950 dark:text-white">Gowtham TB</p>
            <p className="mt-0.5 text-[11px] text-neutral-500">Sridevi Arts &amp; Science College</p>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="min-w-0 lg:pl-64">
        {/* Sticky Top Header */}
        <header className="sticky top-0 z-30 border-b border-neutral-200 bg-white/95 backdrop-blur-md dark:border-neutral-800 dark:bg-neutral-900/95">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
            <div className="flex min-w-0 flex-1 items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                className="rounded-xl border border-neutral-200 p-2 text-neutral-700 hover:bg-neutral-100 lg:hidden cursor-pointer dark:border-neutral-700 dark:text-neutral-200"
                aria-label="Open navigation menu"
              >
                <Menu className="h-5 w-5" />
              </button>

              {/* Global Search */}
              <div className="relative min-w-0 flex-1 max-w-lg">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
                <input
                  ref={searchRef}
                  type="text"
                  value={searchQuery}
                  onFocus={() => {
                    if (searchResults.length > 0) setSearchOpen(true);
                  }}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search commands, packages, errors, drivers... (Ctrl+K)"
                  className="w-full rounded-xl border border-neutral-300 bg-neutral-50/70 py-2 pl-10 pr-4 text-sm text-neutral-950 placeholder:text-neutral-400 focus:border-emerald-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600/20 dark:border-neutral-700 dark:bg-neutral-950 dark:text-white"
                />

                {searchOpen && searchQuery.trim() && (
                  <div className="animate-toast-info absolute left-0 right-0 top-full mt-2 max-h-80 overflow-y-auto rounded-2xl border border-neutral-200 bg-white p-2 shadow-xl dark:border-neutral-700 dark:bg-neutral-900">
                    <div className="flex items-center justify-between px-2 py-1 text-[11px] font-semibold uppercase text-neutral-400">
                      <span>Search Results ({searchResults.length})</span>
                      <button
                        type="button"
                        onClick={() => setSearchOpen(false)}
                        className="text-neutral-500 hover:text-neutral-900 cursor-pointer"
                      >
                        Close
                      </button>
                    </div>
                    {searchResults.length === 0 ? (
                      <p className="px-3 py-4 text-center text-xs text-neutral-500">
                        No matches found. Try searching in Command Generator!
                      </p>
                    ) : (
                      searchResults.map((item) => (
                        <button
                          key={`${item.type}-${item.id}`}
                          type="button"
                          onClick={() => navigate(item.module)}
                          className="flex w-full items-start justify-between gap-2 rounded-xl px-3 py-2 text-left transition hover:bg-emerald-50 dark:hover:bg-neutral-800 cursor-pointer"
                        >
                          <div className="min-w-0">
                            <p className="truncate text-sm font-semibold text-neutral-950 dark:text-white">
                              {item.title}
                            </p>
                            <p className="truncate text-xs text-neutral-500">{item.subtitle}</p>
                          </div>
                          <span className="shrink-0 rounded bg-neutral-950 px-2 py-0.5 text-[10px] font-bold uppercase text-emerald-400">
                            {item.type}
                          </span>
                        </button>
                      ))
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Right Controls: Distro Selector + Theme Toggle */}
            <div className="flex shrink-0 items-center gap-2.5">
              <div className="hidden sm:flex items-center gap-2">
                <span className="text-xs font-semibold text-neutral-500">Distro:</span>
                <select
                  value={activeDistroId}
                  onChange={(e) => handleDistroChange(e.target.value)}
                  aria-label="Global Linux Distribution"
                  className="rounded-xl border border-neutral-300 bg-white px-3 py-2 text-xs font-bold text-neutral-950 focus:border-emerald-600 focus:outline-none dark:border-neutral-700 dark:bg-neutral-950 dark:text-white"
                >
                  {data.distros.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.name}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="button"
                onClick={() => setDarkMode((v) => !v)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-neutral-300 bg-white text-neutral-800 transition hover:border-emerald-600 hover:text-emerald-700 cursor-pointer dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-200"
                title={darkMode ? 'Switch to White Theme' : 'Switch to Dark Theme'}
                aria-label="Toggle theme"
              >
                {darkMode ? <Sun className="h-4 w-4 text-emerald-400" /> : <Moon className="h-4 w-4" />}
              </button>
            </div>
          </div>
        </header>

        {/* Active Module Content or 404 Not Found Page */}
        <main className="mx-auto min-w-0 max-w-7xl px-4 py-6 sm:px-6 lg:py-8">
          {notFoundPath ? (
            <NotFoundPage missingPath={notFoundPath} onNavigate={navigate} />
          ) : (
            <>
              {activeModule === 'dashboard' && (
                <DashboardHome
                  activeDistro={activeDistro}
                  distros={data.distros}
                  onSelectDistro={handleDistroChange}
                  onNavigate={navigate}
                  popularCommands={data.popularCommands}
                  packages={data.packages}
                  errorTemplates={data.errorTemplates}
                  communityPosts={data.communityPosts}
                  learningModules={data.learningModules}
                  onQuickPrompt={(p) => {
                    setQuickPrompt(p);
                    navigate('commands');
                  }}
                  onQuickError={(errText) => {
                    setQuickError(errText);
                    navigate('errors');
                  }}
                />
              )}

              {activeModule === 'commands' && (
                <CommandGenerator
                  distros={data.distros}
                  activeDistroId={activeDistroId}
                  onSelectDistro={handleDistroChange}
                  initialPrompt={quickPrompt}
                  onPackagesUpdated={(pkgs: LinuxPackage[]) =>
                    setData((prev) => (prev ? { ...prev, packages: pkgs } : prev))
                  }
                />
              )}

              {activeModule === 'packages' && (
                <PackageFinder
                  packages={data.packages}
                  packageBundles={data.packageBundles}
                  distros={data.distros}
                  activeDistroId={activeDistroId}
                  onSelectDistro={handleDistroChange}
                />
              )}

              {activeModule === 'errors' && (
                <ErrorDecoder
                  errorTemplates={data.errorTemplates}
                  distros={data.distros}
                  activeDistroId={activeDistroId}
                  onSelectDistro={handleDistroChange}
                  initialErrorText={quickError}
                />
              )}

              {activeModule === 'drivers' && (
                <DriverCompatibility
                  drivers={data.drivers}
                  distros={data.distros}
                  activeDistroId={activeDistroId}
                  onSelectDistro={handleDistroChange}
                />
              )}

              {activeModule === 'learning' && (
                <LearningCenter modules={data.learningModules} activeDistro={activeDistro} />
              )}

              {activeModule === 'community' && (
                <CommunityHub
                  posts={data.communityPosts}
                  distros={data.distros}
                  activeDistroId={activeDistroId}
                  onPostsChange={(updated: CommunityPost[]) =>
                    setData((prev) => (prev ? { ...prev, communityPosts: updated } : prev))
                  }
                />
              )}

              {activeModule === 'about' && (
                <AboutPage distros={data.distros} packageCount={data.packages.length} />
              )}
            </>
          )}
        </main>
      </div>

      {/* Corner-Sneaking Green & Black Penguin Companion */}
      <BuddyBot activeModule={activeModule} activeDistroId={activeDistroId} darkMode={darkMode} />
    </div>
  );
}

export default App;
