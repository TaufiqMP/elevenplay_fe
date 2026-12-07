import Link from 'next/link';
import { RiChat3Line, RiHeart3Line } from '@remixicon/react';
import { cx } from '@/utils/cx';
import { excerptOf, formatForumDate } from './format';

//Kartu thread di daftar forum
export default function ThreadCard({ thread }) {
  const authorName = thread.author ?? 'Member';
  const initial = authorName.trim().charAt(0).toUpperCase() || 'M';

  return (
    <Link
      href={`/forum/${thread.slug}`}
      className={cx(
        'group block overflow-hidden rounded-xl border border-slate-200/90 border-l-4 border-l-brand bg-white p-5 shadow-card',
        'transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-400/80 hover:border-l-brand-600 hover:shadow-card-hover'
      )}
    >
      {/* Baris kategori & tag */}
      <div className="flex flex-wrap items-center gap-2">
        {thread.category && (
          <span className="inline-block -skew-x-12 rounded-sm bg-gradient-to-r from-brand-600 to-brand px-2.5 py-0.5 shadow-xs">
            <span className="block skew-x-12 text-[11px] font-extrabold tracking-wider text-white uppercase">
              {thread.category}
            </span>
          </span>
        )}
        {thread.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-md border border-slate-200/90 bg-slate-50 px-2.5 py-0.5 text-xs font-semibold text-slate-600 transition-colors duration-150 group-hover:border-brand-200 group-hover:bg-brand-50/50 group-hover:text-brand-700"
          >
            #{tag}
          </span>
        ))}
      </div>

      {/* Judul & ringkasan */}
      <h2 className="mt-3 text-lg font-extrabold leading-snug tracking-tight text-slate-900 transition-colors duration-150 group-hover:text-brand-600 sm:text-xl">
        {thread.title}
      </h2>
      <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-slate-600">
        {excerptOf(thread.body)}
      </p>

      {/* Baris footer HUD: penulis di kiri, statistik interaksi di kanan */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3">
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <span
            aria-hidden="true"
            className="grid h-6 w-6 shrink-0 place-items-center rounded-md bg-brand-50 text-[11px] font-extrabold text-brand-700 ring-1 ring-brand-200/80"
          >
            {initial}
          </span>
          <span className="font-semibold text-slate-700">{authorName}</span>
          <span className="text-slate-300">•</span>
          <span>{formatForumDate(thread.published_at)}</span>
        </div>

        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 rounded-md bg-slate-100/90 px-2 py-1 text-xs font-bold text-slate-600 tabular-nums">
            <RiHeart3Line className="h-3.5 w-3.5 text-brand-500" aria-hidden="true" />
            {thread.likes}
          </span>
          <span className="inline-flex items-center gap-1 rounded-md bg-slate-100/90 px-2 py-1 text-xs font-bold text-slate-600 tabular-nums">
            <RiChat3Line className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
            {thread.comments}
          </span>
        </div>
      </div>
    </Link>
  );
}
