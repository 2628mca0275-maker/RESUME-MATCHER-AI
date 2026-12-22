import { useMemo, useState } from 'react';
import {
  BookOpen,
  Check,
  Copy,
  ExternalLink,
  PlayCircle,
  Search,
  X,
} from 'lucide-react';
import { getPlaylistForSkill } from '../../lib/learningResources';
import { AnimatedTabs } from '../ui/tabs';
import { cn } from '../../lib/utils';

const GROUPS = [
  {
    id: 'matched',
    title: 'Matched Skills',
    subtitle: 'Found in both resume and job description',
    dot: 'bg-blue-600',
    pill: 'border-blue-200/80 bg-blue-50/60 text-blue-900 hover:border-blue-400 hover:bg-blue-50',
  },
  {
    id: 'missing',
    title: 'Missing Priority Gaps',
    subtitle: 'Required or requested skills not yet evidenced',
    dot: 'bg-[#0a0d14]',
    pill: 'border-[#0a0d14] bg-[#0a0d14] text-white hover:bg-[#222836]',
  },
  {
    id: 'extra',
    title: 'Bonus & Transferable',
    subtitle: 'Additional strengths beyond core requirements',
    dot: 'bg-[#b0b7c3]',
    pill: 'border-[#e6e8ec] bg-[#f6f7f9] text-[#3d4454] hover:border-[#cfd4de] hover:bg-white',
  },
];

export function SkillMatrix({ matched = [], missing = [], extra = [], onNotify }) {
  const [filter, setFilter] = useState('all');
  const [query, setQuery] = useState('');
  const [copiedKey, setCopiedKey] = useState('');

  const byType = { matched, missing, extra };
  const totalCount = matched.length + missing.length + extra.length;
  const q = query.trim().toLowerCase();

  const visibleGroups = GROUPS.filter((g) => filter === 'all' || g.id === filter).map(
    (g) => ({
      ...g,
      items: q ? byType[g.id].filter((s) => s.toLowerCase().includes(q)) : byType[g.id],
    })
  );

  const visibleFlat = visibleGroups.flatMap((g) => g.items);

  const playlists = useMemo(
    () => missing.map((skill) => getPlaylistForSkill(skill)),
    [missing]
  );

  async function handleCopy(name, key) {
    try {
      await navigator.clipboard.writeText(name);
      setCopiedKey(key);
      onNotify?.(`Copied "${name}"`);
      setTimeout(() => setCopiedKey(''), 1200);
    } catch {
      // Clipboard unavailable
    }
  }

  async function handleCopyAll() {
    if (!visibleFlat.length) return;
    try {
      await navigator.clipboard.writeText(visibleFlat.join(', '));
      onNotify?.(`Copied ${visibleFlat.length} skills`);
    } catch {
      onNotify?.('Clipboard unavailable', 'error');
    }
  }

  return (
    <div className="space-y-12">
      {/* Open Clean Toolbar */}
      <div>
        <div className="flex flex-col justify-between gap-4 border-b border-[#e6e8ec] pb-5 sm:flex-row sm:items-center">
          <AnimatedTabs
            size="sm"
            layoutId="skill-matrix-filter"
            activeTab={filter}
            onChange={setFilter}
            tabs={[
              { id: 'all', label: 'All', count: totalCount },
              { id: 'matched', label: 'Matched', count: matched.length },
              { id: 'missing', label: 'Missing', count: missing.length },
              { id: 'extra', label: 'Bonus', count: extra.length },
            ]}
          />

          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#9aa3b2]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search skills..."
                aria-label="Search skills"
                className="h-9 w-48 rounded-lg border border-[#e6e8ec] bg-[#f6f7f9] pl-8 pr-7 text-[12.5px] text-[#0a0d14] placeholder:text-[#9aa3b2] transition-colors focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-500/10 sm:w-56"
              />
              {query && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => setQuery('')}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-[#9aa3b2] hover:text-[#0a0d14]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            {visibleFlat.length > 0 && (
              <button
                type="button"
                onClick={handleCopyAll}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#e6e8ec] bg-white px-3 text-[12px] font-medium text-[#3d4454] transition-colors hover:bg-[#f6f7f9]"
              >
                <Copy className="h-3.5 w-3.5 text-[#8a92a2]" />
                <span>Copy</span>
              </button>
            )}
          </div>
        </div>

        {/* Clean Borderless Skill Rows */}
        {visibleFlat.length === 0 ? (
          <div className="py-14 text-center text-[13px] text-[#8a92a2]">
            No skills match &ldquo;{query}&rdquo;.
          </div>
        ) : (
          <div className="divide-y divide-[#e6e8ec]">
            {visibleGroups.map((group) => (
              <div
                key={group.id}
                className="grid grid-cols-1 gap-4 py-7 lg:grid-cols-12 lg:gap-8"
              >
                <div className="lg:col-span-4">
                  <div className="flex items-center gap-2">
                    <span className={cn('h-2 w-2 rounded-full', group.dot)} />
                    <h3 className="text-[14px] font-semibold text-[#0a0d14]">
                      {group.title}
                    </h3>
                    <span className="font-mono text-[11px] text-[#8a92a2]">
                      {group.items.length}
                    </span>
                  </div>
                  <p className="mt-1 text-[12.5px] text-[#8a92a2]">{group.subtitle}</p>
                </div>

                <div className="flex flex-wrap gap-2 lg:col-span-8">
                  {group.items.length === 0 ? (
                    <span className="text-[13px] text-[#9aa3b2]">None identified.</span>
                  ) : (
                    group.items.map((name, idx) => {
                      const key = `${group.id}-${name}-${idx}`;
                      const isCopied = copiedKey === key;
                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() => handleCopy(name, key)}
                          title="Click to copy"
                          className={cn(
                            'inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[12.5px] font-medium transition-colors',
                            group.pill
                          )}
                        >
                          <span>{name}</span>
                          {isCopied && <Check className="h-3 w-3 opacity-85" />}
                        </button>
                      );
                    })
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Recommended Playlists as Clean Editorial Rows (Zero Box Soup) */}
      {playlists.length > 0 && (
        <div className="border-t border-[#e6e8ec] pt-10">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-2">
            <div>
              <h3 className="text-[17px] font-semibold tracking-[-0.02em] text-[#0a0d14]">
                Recommended Playlists for Missing Gaps
              </h3>
              <p className="mt-1 text-[13px] text-[#687082]">
                Curated YouTube playlists and official docs matched to each gap.
              </p>
            </div>
            <span className="font-mono text-[11px] text-[#8a92a2]">
              {playlists.length} resource{playlists.length === 1 ? '' : 's'}
            </span>
          </div>

          <div className="divide-y divide-[#e6e8ec] border-y border-[#e6e8ec]">
            {playlists.map((item, idx) => (
              <div
                key={`${item.skill}-${idx}`}
                className="flex flex-col justify-between gap-4 py-5 transition-colors hover:bg-[#fafafa] sm:flex-row sm:items-center sm:px-3"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[14px] font-semibold text-[#0a0d14]">
                      {item.skill}
                    </span>
                    <span className="text-[#cfd4de]">·</span>
                    <span className="text-[13px] font-medium text-blue-600">
                      {item.creator}
                    </span>
                    <span className="font-mono text-[11px] text-[#8a92a2]">
                      {item.estHours} · {item.level}
                    </span>
                  </div>
                  <p className="mt-1 text-[13px] text-[#687082]">
                    {item.courseTitle} — {item.focus}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <a
                    href={item.playlistUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-[#0a0d14] px-3 text-[12px] font-medium text-white transition-colors hover:bg-blue-600"
                  >
                    <PlayCircle className="h-3.5 w-3.5" />
                    <span>Playlist</span>
                    <ExternalLink className="h-3 w-3 opacity-70" />
                  </a>
                  <a
                    href={item.docsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-[#e6e8ec] bg-white px-3 text-[12px] font-medium text-[#3d4454] transition-colors hover:border-[#cfd4de] hover:text-[#0a0d14]"
                  >
                    <BookOpen className="h-3.5 w-3.5 text-[#8a92a2]" />
                    <span>Docs</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
