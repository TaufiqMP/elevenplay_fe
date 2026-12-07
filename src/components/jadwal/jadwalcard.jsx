import { RiArrowRightUpLine, RiTimeLine } from '@remixicon/react';
import { GamepadIcon, TiktokIcon } from '@/components/ui/icons';
import { cx } from '@/utils/cx';
import { formatPlace, formatWhen, scheduleLink } from './jadwalformat';

//Kartu jadwal beranda. big = kartu besar di kiri, selain itu kartu kecil di samping
//preview = tampilan di form admin, tanpa link
export default function JadwalCard({ schedule, settings, big = false, preview = false, className = '' }) {
  const isRoomMatch = schedule.type === 'room_match';
  const Icon = isRoomMatch ? GamepadIcon : TiktokIcon;
  const typeLabel = isRoomMatch ? 'Room Match' : 'Live TikTok';
  const place = formatPlace(schedule, settings);
  const link = preview ? null : scheduleLink(schedule, settings);

  const content = (
    <>
      {/* Garis aksen oranye di sisi kiri */}
      <span
        aria-hidden="true"
        className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-brand-500 via-brand to-amber-400"
      />

      {/* Ikon kotak gelap sporty */}
      <span
        className={cx(
          'grid shrink-0 place-items-center rounded-xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 text-white shadow-sm ring-1 ring-brand/40',
          'transition-colors duration-150 group-hover:ring-brand',
          big ? 'h-20 w-20' : 'h-12 w-12'
        )}
      >
        <Icon className={big ? 'h-10 w-10 text-brand-400' : 'h-6 w-6 text-brand-400'} />
      </span>

      <div className="min-w-0 flex-1">
        {/* Label tipe jadwal bergaya HUD */}
        <span className="inline-flex items-center gap-1.5 rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-extrabold tracking-wider text-slate-700 uppercase">
          <span
            aria-hidden="true"
            className={cx('h-1.5 w-1.5 rounded-full', isRoomMatch ? 'bg-brand' : 'bg-rose-500')}
          />
          {typeLabel}
        </span>

        <h3
          className={cx(
            'mt-1.5 font-extrabold tracking-tight text-slate-900 transition-colors duration-150 group-hover:text-brand-600',
            big ? 'text-xl sm:text-2xl' : 'text-base leading-snug'
          )}
        >
          {schedule.title || 'Judul jadwal'}
        </h3>

        <p
          className={cx(
            'mt-1.5 flex items-center gap-1.5 text-slate-600',
            big ? 'text-sm' : 'text-xs'
          )}
        >
          <RiTimeLine className="h-3.5 w-3.5 shrink-0 text-brand-500" aria-hidden="true" />
          <span className="truncate">
            {formatWhen(schedule)}
            {place && ` · ${place}`}
          </span>
        </p>
      </div>

      {link && (
        <span
          aria-hidden="true"
          className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-slate-100 text-slate-500 transition-all duration-150 group-hover:bg-brand group-hover:text-white"
        >
          <RiArrowRightUpLine className="h-4 w-4" />
        </span>
      )}
    </>
  );

  const boxClass = cx(
    'group relative flex items-center overflow-hidden rounded-xl border border-slate-200/90 bg-white shadow-card',
    big ? 'gap-5 p-6 sm:p-8' : 'gap-4 p-4 sm:p-5',
    className
  );

  if (!link) return <div className={boxClass}>{content}</div>;

  return (
    <a
      href={link}
      target="_blank"
      rel="noreferrer"
      className={cx(
        boxClass,
        'transition-all duration-300 hover:-translate-y-0.5 hover:border-brand hover:shadow-[0_12px_28px_-6px_rgba(255,106,0,0.35)] active:brightness-95'
      )}
    >
      {content}
    </a>
  );
}
