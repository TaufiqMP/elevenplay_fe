'use client';

import { RiArrowRightSLine, RiTrophyLine, RiWhatsappLine } from '@remixicon/react';
import { cx } from '@/utils/cx';
import { useObjectUrl } from './photopicker';

//Tiruan kartu katalog publik, berubah langsung mengikuti isi form
export default function CardPreview({ title, subtitle, tierLabel, mainFile, mainImageUrl }) {
  const url = useObjectUrl(mainFile);

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200/90 bg-white shadow-card">
      <div className="h-1 w-full bg-gradient-to-r from-brand-600 via-brand to-amber-400" />
      <div className="relative aspect-[16/9] bg-slate-950">
        {url || mainImageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={url || mainImageUrl} alt="Pratinjau foto kartu" className="h-full w-full object-cover" />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 p-4 text-center">
            <RiTrophyLine className="mb-1 h-8 w-8 text-brand-400/70" aria-hidden="true" />
            <span className="text-xs font-semibold text-slate-300">Belum ada foto</span>
          </div>
        )}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/10 to-slate-950/20"
        />
        {tierLabel && (
          <div className="absolute bottom-2.5 left-2.5">
            <div className="-skew-x-12 rounded-sm bg-gradient-to-r from-brand-600 via-brand to-amber-500 px-3 py-1 shadow-md ring-1 ring-white/25">
              <span className="flex skew-x-12 items-center gap-1.5 text-xs font-extrabold tracking-wider text-white uppercase">
                <RiTrophyLine className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                {tierLabel}
              </span>
            </div>
          </div>
        )}
        <div className="absolute top-2.5 right-2.5 flex items-center gap-1.5 rounded-md border border-white/20 bg-slate-950/80 px-2.5 py-1 font-mono text-[11px] font-bold tracking-wider text-white backdrop-blur-md">
          <span className="h-1.5 w-1.5 rounded-full bg-brand-400" aria-hidden="true" />
          EK-XXXX
        </div>
      </div>

      <div className="p-5">
        <h3 className={cx('line-clamp-1 text-lg font-extrabold tracking-tight', title ? 'text-slate-900' : 'text-slate-400')}>
          {title || 'Judul akun'}
        </h3>
        <p className={cx('mt-1.5 line-clamp-2 min-h-[2.5rem] text-sm leading-relaxed', subtitle ? 'text-slate-500' : 'text-slate-400')}>
          {subtitle || 'Subjudul akun'}
        </p>
        <div className="mt-4 flex items-center justify-between gap-3 border-t border-slate-100 pt-3">
          <span className="inline-flex items-center gap-1 text-sm font-bold text-slate-600">
            Detail Akun
            <RiArrowRightSLine className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-whatsapp px-3.5 py-1.5 text-sm font-bold text-white shadow-sm">
            Hubungi
            <RiWhatsappLine className="h-4 w-4 shrink-0" aria-hidden="true" />
          </span>
        </div>
      </div>
    </div>
  );
}