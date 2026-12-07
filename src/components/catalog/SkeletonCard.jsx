import React from 'react';

//Kerangka kartu katalog saat data masih dimuat. Kilau hanya di bagian isi, pembungkus tetap putih
export default function SkeletonCard() {
  return (
    <div
      className="flex h-full w-full flex-col overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-card"
      aria-hidden="true"
    >
      <div className="h-1 w-full bg-slate-200" />
      <div className="relative aspect-[16/9] w-full skeleton">
        <div className="absolute bottom-2.5 left-2.5 h-6 w-24 -skew-x-12 rounded-sm bg-slate-300/80" />
        <div className="absolute top-2.5 right-2.5 h-5 w-16 rounded-md bg-slate-300/80" />
      </div>

      <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
        <div className="space-y-2.5">
          <div className="h-5 w-3/4 rounded skeleton" />
          <div className="h-3.5 w-full rounded skeleton" />
          <div className="h-3.5 w-5/6 rounded skeleton" />
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
          <div className="h-4 w-20 rounded skeleton" />
          <div className="h-8 w-24 rounded-lg skeleton" />
        </div>
      </div>
    </div>
  );
}
