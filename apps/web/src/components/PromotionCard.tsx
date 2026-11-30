import Link from "next/link";
import type { Promotion } from "@/lib/promotion/Promotion";
import { checkIfExpired, type ExpiryStatus } from "@/lib/expiry";
import { zineDisplay, zineMono } from "@/lib/fonts";

interface PromotionCardProps {
  promotion: Promotion;
}

const LOCALE = "en-CA";
// Times are shown exactly as stored (UTC), so "10:30Z" displays as 10:30 AM.
const TIME_ZONE = "UTC";

const dayFormat = new Intl.DateTimeFormat(LOCALE, {
  weekday: "short",
  month: "short",
  day: "numeric",
  timeZone: TIME_ZONE,
});

const timeFormat = new Intl.DateTimeFormat(LOCALE, {
  hour: "numeric",
  minute: "2-digit",
  timeZone: TIME_ZONE,
});

export function PromotionCard({ promotion }: PromotionCardProps) {
  const title = promotion.offerText?.trim() || "Untitled promotion";
  const status = checkIfExpired(promotion.startDate, promotion.endDate);
  const hasDates = Boolean(promotion.startDate || promotion.endDate);
  // With no dates, "Ends soon" would be misleading, so say the promotion is still to come.
  const statusLabel = !hasDates && status === "warning"
    ? "Coming soon"
    : { success: "Active", warning: "Ends soon", error: "Expired" }[status];
  const restrictions = promotion.restrictions?.filter((r) => r.trim()) ?? [];

  return (
    <Link
      href={`/places/${promotion.place?.id}`}
      className={`${zineDisplay.className} block border-2 border-[#F3EEE3] bg-[#070D1C] p-4 text-[#F3EEE3] shadow-[6px_6px_0_#ED1B2F] transition-[translate,box-shadow] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[8px_8px_0_#ED1B2F] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ED1B2F]`}
    >
      <div className="relative">
        {/* Striped block stands in for the photo, same as PlaceCard */}
        <div
          aria-hidden="true"
          className="h-28 border-2 border-[#F3EEE3] bg-[repeating-linear-gradient(-45deg,#131C33_0_8px,#0C1428_8px_16px)]"
        />
        <StatusStamp status={status} label={statusLabel} />
      </div>

      <div className="mt-8 flex flex-col gap-3">
        <p className="text-base font-extrabold uppercase text-[#FF5A69]">
          Promotion
        </p>
        <h3 className="break-words text-[34px] font-extrabold uppercase leading-[0.9] tracking-[-0.04em]">
          <ZineName name={title} />
        </h3>
        <div className="flex flex-wrap items-center gap-2 text-[15px] font-bold">
          {restrictions.length > 0 ? (
            restrictions.map((restriction) => (
              <span key={restriction} className="min-w-0 break-words border-2 border-[#F3EEE3] px-2.5 py-1 font-semibold">
                <span className="sr-only">Restriction: </span>
                {restriction}
              </span>
            ))
          ) : (
            <span className="border-2 border-[#8E97AE] px-2.5 py-1 text-[#BFC5D3]">No restrictions</span>
          )}
        </div>
        <Dates start={promotion.startDate} end={promotion.endDate} />
        <p className={`${zineMono.className} break-words text-sm text-[#BFC5D3]`}>
          {promotion.place?.name ? `Place: ${promotion.place.name}` : "Place TBA"}
        </p>
      </div>

      <div className="mt-4 flex items-center justify-between border-t-2 border-[#F3EEE3] pt-3 text-base font-extrabold uppercase">
        <span>See the place</span>
        <span aria-hidden="true">→</span>
      </div>
    </Link>
  );
}

// Start and end dates, one labeled row each.
function Dates({ start, end }: { start?: Date; end?: Date }) {
  if (!start && !end) {
    return (
      <p className="border-2 border-[#8E97AE] px-2.5 py-1 text-[15px] font-bold text-[#BFC5D3]">Date TBA</p>
    );
  }

  // Missing start: 0:00 on the end day. Missing end: 23:59 on the start day.
  const from = start ?? new Date(new Date(end!).setUTCHours(0, 0, 0, 0));
  const to = end ?? new Date(new Date(start!).setUTCHours(23, 59, 0, 0));

  return (
    <dl className="flex flex-col gap-1.5">
      <DateRow label="From" date={from} />
      <DateRow label="To" date={to} />
    </dl>
  );
}

function DateRow({ label, date }: { label: string; date: Date }) {
  return (
    <div className="flex">
      <dt className={`${zineDisplay.className} flex w-16 shrink-0 items-center justify-center bg-[#070D1C] text-sm font-bold uppercase text-[#F3EEE3]`}>
        {label}
      </dt>
      <dd className="flex flex-1 flex-wrap items-baseline justify-between gap-x-3 px-3 py-2 text-lg font-bold leading-tight">
        <span>{dayFormat.format(date)}</span>
        <span>{timeFormat.format(date)}</span>
      </dd>
    </div>
  );
}

// Same look as FreshnessStamp, with the expiry statuses.
function StatusStamp({ status, label }: { status: ExpiryStatus; label: string }) {
  const look = {
    success: "border-solid border-[#F3EEE3]",
    warning: "border-dashed border-[#F7C25A] text-[#F7C25A]",
    error: "border-dashed border-[#FF5A69] text-[#FF5A69]",
  }[status];
  const mark = { success: "✓", warning: "!", error: "×" }[status];

  return (
    <div
      className={`${zineMono.className} absolute -bottom-4 -right-1.5 inline-block -rotate-[8deg] border-[3px] bg-[#070D1C] px-2.5 py-1.5 text-[13px] font-bold uppercase ${look}`}
    >
      <span aria-hidden="true">{mark}</span> {label}
    </div>
  );
}

// Prints the name with its last word in McGill red, same as PlaceCard.
function ZineName({ name }: { name: string }) {
  const words = name.trim().split(/\s+/);
  if (words.length < 2) {
    return <>{name}</>;
  }
  const lastWord = words.pop();
  return (
    <>
      {words.join(" ")} <span className="text-[#ED1B2F]">{lastWord}</span>
    </>
  );
}

export function PromotionCardGrid({ promotions }: { promotions: Promotion[] }) {
  return (
    <div className="grid grid-cols-1 gap-3 p-4 sm:grid-cols-2">
      {promotions.map((promotion) => (
        <PromotionCard key={promotion.id} promotion={promotion} />
      ))}
    </div>
  );
}

export default PromotionCard;
