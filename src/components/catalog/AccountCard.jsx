'use client';

/* eslint-disable @next/next/no-img-element */
import React, { useState } from 'react';
import Link from 'next/link';
import { RiArrowRightSLine, RiTrophyLine, RiWhatsappLine } from '@remixicon/react';
import { useSettings } from '@/components/ui/usesettings';
import { cx } from '@/utils/cx';

export default function AccountCard({ account, imageClass = 'aspect-[16/9]' }) {
  const [imageError, setImageError] = useState(false);
  const settings = useSettings();

  const {
    code = 'ACC',
    title = 'Akun eFootball',
    subtitle = 'Spesifikasi squad eFootball',
    tier_label = 'Starter',
    main_image_url,
  } = account || {};

  //Nomor WhatsApp admin diambil dari Pengaturan. Belum diisi = tombol Hubungi disembunyikan
  const waMessage = encodeURIComponent(
    `Halo Admin Elevenplay, saya tertarik dengan akun "${title}" (Kode: ${code}). Apakah masih tersedia?`
  );
  const waLink = settings?.whatsapp_url ? `${settings.whatsapp_url}?text=${waMessage}` : null;

  return (
    <div
      className={cx(
        'group relative flex h-full w-full flex-col overflow-hidden rounded-xl border border-slate-200/90 bg-white shadow-card',
        'transition-all duration-300 hover:-translate-y-1 hover:border-brand-400/80 hover:shadow-card-hover'
      )}
    >
      {/* Garis aksen gaming di tepi atas kartu */}
      <div className="h-1 w-full bg-gradient-to-r from-brand-600 via-brand to-amber-400 opacity-85 transition-opacity duration-300 group-hover:opacity-100" />

      {/* Tautan Card Menuju Halaman Detail */}
      <Link
        href={`/katalog/${encodeURIComponent(code)}`}
        className={cx('relative block w-full overflow-hidden bg-slate-950 focus:outline-none', imageClass)}
      >
        {/* Gambar Utama / Fallback eFootball Field */}
        {!imageError && main_image_url ? (
          <img
            src={main_image_url}
            alt={title}
            onError={() => setImageError(true)}
            className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 p-4 text-center">
            <RiTrophyLine className="mb-1.5 h-9 w-9 text-brand-400/80" aria-hidden="true" />
            <span className="text-xs font-bold tracking-wide text-slate-200 uppercase">Preview Squad</span>
            <span className="mt-0.5 font-mono text-[11px] text-slate-400">{code}</span>
          </div>
        )}

        {/* Scrim gelap tipis supaya badge HUD selalu jelas di atas screenshot */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/10 to-slate-950/20"
        />

        {/* Badge Tier bergaya esports ribbon (kiri bawah) */}
        <div className="absolute bottom-2.5 left-2.5">
          <div className="-skew-x-12 rounded-sm bg-gradient-to-r from-brand-600 via-brand to-amber-500 px-3 py-1 shadow-md ring-1 ring-white/25">
            <span className="flex skew-x-12 items-center gap-1.5 text-[11px] font-extrabold tracking-wider text-white uppercase sm:text-xs">
              <RiTrophyLine className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {tier_label || 'Sultan'}
            </span>
          </div>
        </div>

        {/* Badge Kode Akun bergaya HUD (kanan atas) */}
        <div className="absolute top-2.5 right-2.5 flex items-center gap-1.5 rounded-md border border-white/20 bg-slate-950/80 px-2.5 py-1 font-mono text-[11px] font-bold tracking-wider text-white shadow-sm backdrop-blur-md">
          <span className="h-1.5 w-1.5 rounded-full bg-brand-400" aria-hidden="true" />
          {code}
        </div>
      </Link>

      {/* Konten Card */}
      <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
        <Link href={`/katalog/${encodeURIComponent(code)}`} className="block focus:outline-none">
          <h2 className="line-clamp-1 text-base font-extrabold tracking-tight text-slate-900 transition-colors duration-150 group-hover:text-brand-600 sm:text-lg">
            {title}
          </h2>
          <p className="mt-1.5 line-clamp-2 min-h-[2.5rem] text-xs leading-relaxed text-slate-500 sm:text-sm">
            {subtitle || 'Klik untuk melihat rincian spesifikasi lengkap akun.'}
          </p>
        </Link>

        {/* Baris Tombol Aksi Bawah */}
        <div className="mt-4 flex items-center justify-between gap-3 border-t border-slate-100 pt-3">
          <Link
            href={`/katalog/${encodeURIComponent(code)}`}
            className="group/detail inline-flex items-center gap-1 text-xs font-bold text-slate-600 transition-colors duration-150 hover:text-brand-600 sm:text-sm"
          >
            <span>Detail Akun</span>
            <RiArrowRightSLine
              className="h-4 w-4 transition-transform duration-150 group-hover/detail:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>

          {/* Tombol Hubungi WhatsApp */}
          {waLink && (
            <a
              href={waLink}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => e.stopPropagation()}
              className={cx(
                'inline-flex items-center gap-1.5 rounded-lg bg-whatsapp px-3.5 py-1.5 text-xs font-bold text-white shadow-sm sm:text-sm',
                'transition-all duration-150 hover:bg-whatsapp-hover hover:shadow-md active:brightness-95'
              )}
              title={`Hubungi Admin untuk akun ${code}`}
            >
              <span>Hubungi</span>
              <RiWhatsappLine className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
