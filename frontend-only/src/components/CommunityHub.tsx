import { ArrowBigUp, Bookmark, Loader2, Plus, Send, Users } from 'lucide-react';
import { useMemo, useState } from 'react';
import { api } from '../localEngine';
import type { CommunityPost, Distro } from '../types';
import { TerminalBlock } from './TerminalBlock';
import { useToast } from './ToastProvider';

interface CommunityHubProps {
  posts: CommunityPost[];
  distros: Distro[];
  activeDistroId: string;
  onPostsChange: (posts: CommunityPost[]) => void;
}

export function CommunityHub({ posts, distros, activeDistroId, onPostsChange }: CommunityHubProps) {
  const [filterDistro, setFilterDistro] = useState('all');
  const [showComposer, setShowComposer] = useState(false);
  const [bookmarks, setBookmarks] = useState<string[]>([]);

  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [distro, setDistro] = useState(activeDistroId);
  const [category, setCategory] = useState('Tips & Fixes');
  const [summary, setSummary] = useState('');
  const [command, setCommand] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { notify } = useToast();

  const filtered = useMemo(
    () => (filterDistro === 'all' ? posts : posts.filter((p) => p.distro === filterDistro)),
    [posts, filterDistro]
  );

  const handleVote = async (id: string) => {
    try {
      const res = await api.voteCommunityPost(id);
      onPostsChange(posts.map((p) => (p.id === id ? res.post : p)));
      notify('success', 'Upvoted solution', `Total votes: ${res.post.votes}`);
    } catch {
      notify('error', 'Vote failed', 'Could not record upvote.');
    }
  };

  const toggleBookmark = (id: string) => {
    const removing = bookmarks.includes(id);
    setBookmarks((prev) => (removing ? prev.filter((x) => x !== id) : [...prev, id]));
    notify('info', removing ? 'Removed from saved' : 'Saved solution');
  };

  const handlePublish = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const res = await api.createCommunityPost({
        title,
        author: author || 'linux_buddy_user',
        distro,
        category,
        summary,
        command,
        steps: [],
      });
      onPostsChange([res.post, ...posts]);
      setTitle('');
      setSummary('');
      setCommand('');
      setShowComposer(false);
      notify('success', 'Solution published!', res.post.title);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Could not publish post.';
      setError(msg);
      notify('error', 'Publish failed', msg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6 animate-fade-up">
      <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400">
              <Users className="h-3.5 w-3.5" />
              <span>Open-Source Community Knowledge Base</span>
            </div>
            <h1 className="mt-2 text-2xl font-extrabold text-neutral-950 dark:text-white">
              Community Solutions & Guides
            </h1>
            <p className="text-sm text-neutral-600 dark:text-neutral-400">
              Share tested Linux fixes, upvote reliable commands, and contribute across your local network.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowComposer((s) => !s)}
            className="inline-flex items-center gap-2 rounded-xl bg-neutral-950 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700 cursor-pointer dark:bg-emerald-600"
          >
            <Plus className="h-4 w-4 text-emerald-400 dark:text-white" />
            <span>{showComposer ? 'Close Composer' : 'Share a Solution'}</span>
          </button>
        </div>

        <div className="mt-4 flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setFilterDistro('all')}
            className={`rounded-full px-3 py-1 text-xs font-semibold transition cursor-pointer ${
              filterDistro === 'all'
                ? 'bg-emerald-600 text-white'
                : 'border border-neutral-200 bg-white text-neutral-700 dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-300'
            }`}
          >
            All Distros
          </button>
          {distros.map((d) => (
            <button
              key={d.id}
              type="button"
              onClick={() => setFilterDistro(d.id)}
              className={`rounded-full px-3 py-1 text-xs font-semibold transition cursor-pointer ${
                filterDistro === d.id
                  ? 'bg-emerald-600 text-white'
                  : 'border border-neutral-200 bg-white text-neutral-700 dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-300'
              }`}
            >
              {d.name}
            </button>
          ))}
        </div>

        {showComposer && (
          <form
            onSubmit={handlePublish}
            className="mt-5 space-y-4 rounded-xl border border-emerald-200 bg-emerald-50/40 p-5 dark:border-emerald-900 dark:bg-emerald-950/20"
          >
            <h2 className="text-base font-bold text-neutral-950 dark:text-white">Publish a Linux Tip or Fix</h2>
            <div className="grid gap-3 sm:grid-cols-3">
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Solution title (e.g., Fix Bluetooth audio lag)"
                className="sm:col-span-2 rounded-xl border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-neutral-950 focus:border-emerald-600 focus:outline-none dark:border-neutral-700 dark:bg-neutral-950 dark:text-white"
              />
              <input
                type="text"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder="Your handle (optional)"
                className="rounded-xl border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-neutral-950 focus:border-emerald-600 focus:outline-none dark:border-neutral-700 dark:bg-neutral-950 dark:text-white"
              />
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <select
                value={distro}
                onChange={(e) => setDistro(e.target.value)}
                aria-label="Distro"
                className="rounded-xl border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-neutral-950 focus:border-emerald-600 focus:outline-none dark:border-neutral-700 dark:bg-neutral-950 dark:text-white"
              >
                {distros.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name}
                  </option>
                ))}
              </select>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                aria-label="Category"
                className="rounded-xl border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-neutral-950 focus:border-emerald-600 focus:outline-none dark:border-neutral-700 dark:bg-neutral-950 dark:text-white"
              >
                <option>Tips & Fixes</option>
                <option>Performance</option>
                <option>Gaming</option>
                <option>Storage</option>
                <option>Networking</option>
                <option>Reliability</option>
              </select>
            </div>

            <textarea
              rows={2}
              required
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="Briefly explain what problem this solves and why it works..."
              className="w-full rounded-xl border border-neutral-300 bg-white p-3 text-sm text-neutral-950 focus:border-emerald-600 focus:outline-none dark:border-neutral-700 dark:bg-neutral-950 dark:text-white"
            />
            <input
              type="text"
              value={command}
              onChange={(e) => setCommand(e.target.value)}
              placeholder="Terminal command (optional, e.g., sudo systemctl restart bluetooth)"
              className="w-full rounded-xl border border-neutral-300 bg-white px-3.5 py-2.5 font-mono text-xs text-neutral-950 focus:border-emerald-600 focus:outline-none dark:border-neutral-700 dark:bg-neutral-950 dark:text-white"
            />

            {error && <p className="animate-error-shake text-xs font-semibold text-red-600">{error}</p>}

            <div className="flex justify-end">
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2 text-sm font-semibold text-white transition hover:bg-emerald-700 cursor-pointer"
              >
                {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                <span>Publish Post</span>
              </button>
            </div>
          </form>
        )}
      </div>

      {/* Posts Feed */}
      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        {filtered.map((post) => {
          const isBookmarked = bookmarks.includes(post.id);
          return (
            <article
              key={post.id}
              className="min-w-0 flex flex-col justify-between rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-neutral-900"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="rounded-lg bg-neutral-950 px-2.5 py-0.5 text-[11px] font-bold uppercase text-emerald-400">
                      {post.distro}
                    </span>
                    <span className="rounded-lg bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                      {post.category}
                    </span>
                  </div>
                  <span className="text-xs text-neutral-500">{post.createdAt}</span>
                </div>

                <h2 className="text-lg font-bold text-neutral-950 dark:text-white">{post.title}</h2>
                <p className="text-sm text-neutral-600 dark:text-neutral-400">{post.summary}</p>

                {post.command && <TerminalBlock code={post.command} label="verified snippet" compact />}
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-neutral-200 pt-3 dark:border-neutral-800">
                <span className="text-xs font-medium text-neutral-500">Shared by @{post.author}</span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => toggleBookmark(post.id)}
                    className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-semibold transition cursor-pointer ${
                      isBookmarked
                        ? 'border-emerald-600 bg-emerald-50 text-emerald-800'
                        : 'border-neutral-200 bg-white text-neutral-700 hover:border-neutral-400 dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-300'
                    }`}
                  >
                    <Bookmark className="h-3.5 w-3.5" />
                    <span>{isBookmarked ? 'Saved' : 'Save'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleVote(post.id)}
                    className="inline-flex items-center gap-1 rounded-lg bg-neutral-950 px-3 py-1 text-xs font-bold text-white transition hover:bg-emerald-600 cursor-pointer"
                  >
                    <ArrowBigUp className="h-4 w-4 text-emerald-400" />
                    <span>{post.votes}</span>
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

