import Link from 'next/link';
import { RiArrowRightLine, RiCalendarLine, RiNewspaperLine } from '@remixicon/react';
import { cx } from '@/utils/cx';

const dateFormat = new Intl.DateTimeFormat('id-ID', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: 'Asia/Jakarta',
});

//Tanggal pendek untuk kartu, mis. "18 Okt 2026"
export function formatShortDate(iso) {
  if (!iso) return '';
  return dateFormat.format(new Date(iso));
}

//Ringkasan isi berita: paragraf pertama, dipotong kalau terlalu panjang
//Tanda Markdown dibuang supaya ringkasan terbaca sebagai teks biasa. Link tinggal teksnya
export function makeExcerpt(body, maxLength = 140) {
  if (!body) return '';
  const firstParagraph = body
    .trim()
    .split(/\n\s*\n/)[0]
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/[*_`#>~]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  if (firstParagraph.length <= maxLength) return firstParagraph;
  return `${firstParagraph.slice(0, maxLength).trimEnd()}...`;
}

//Kartu berita beranda. Seluruh kartu bisa diklik dan punya efek hover seperti kartu katalog.
//href kosong berarti mode preview (tanpa link)
export default function BeritaCard({ imageUrl, category, date, author, title, excerpt, href }) {
  const cardClass = cx(
    'group relative flex h-full w-full flex-col overflow-hidden rounded-xl border border-slate-200/90 bg-white shadow-card',
    'transition-all duration-300 hover:-translate-y-1 hover:border-brand-400/80 hover:shadow-card-hover'
  );

  const content = (
    <>
      {/* Garis aksen gaming di tepi atas kartu */}
      <div className="h-1 w-full bg-gradient-to-r from-brand-600 via-brand to-amber-400 opacity-85 transition-opacity duration-300 group-hover:opacity-100" />

      <div className="relative aspect-[2/1] overflow-hidden bg-slate-950">
        {imageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={imageUrl}
            alt=""
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 text-slate-400">
            <RiNewspaperLine className="mb-1 h-8 w-8 text-brand-400/70" aria-hidden="true" />
            <span className="text-xs font-semibold text-slate-300">Belum ada foto</span>
          </div>
        )}

        {/* Scrim gelap tipis agar badge kategori selalu kontras */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/65 via-slate-950/10 to-slate-950/25"
        />

        {category && (
          <div className="absolute top-2.5 left-2.5">
            <span className="inline-block -skew-x-12 rounded-sm border border-brand-400/40 bg-slate-950/85 px-2.5 py-0.5 shadow-sm backdrop-blur-md">
              <span className="block skew-x-12 text-[11px] font-extrabold tracking-wider text-brand-300 uppercase">
                {category}
              </span>
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <p className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
          <RiCalendarLine className="h-3.5 w-3.5 shrink-0 text-brand-500" aria-hidden="true" />
          <span>{date || 'Belum terbit'}</span>
          {author && <span className="truncate text-slate-400">• {author}</span>}
        </p>

        <h3
          className={cx(
            'mt-1.5 line-clamp-2 text-base font-extrabold leading-snug tracking-tight transition-colors duration-150 group-hover:text-brand-600',
            title ? 'text-slate-900' : 'text-slate-400'
          )}
        >
          {title || 'Judul berita'}
        </h3>

        <p
          className={cx(
            'mt-1.5 line-clamp-2 text-sm leading-relaxed',
            excerpt ? 'text-slate-600' : 'text-slate-400'
          )}
        >
          {excerpt || 'Ringkasan isi berita akan tampil di sini.'}
        </p>

        <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-3">
          <span className="inline-flex items-center gap-1.5 text-xs font-extrabold tracking-wide text-brand-600 uppercase">
            <span>Baca Selengkapnya</span>
            <RiArrowRightLine
              className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </span>
        </div>
      </div>
    </>
  );

  //Kartu dengan link adalah satu tautan penuh (tidak ada link di dalam link)
  if (href) {
    return (
      <Link href={href} className={cardClass}>
        {content}
      </Link>
    );
  }

  return <article className={cardClass}>{content}</article>;
}
