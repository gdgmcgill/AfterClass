import Link from "next/link";
import type { Event } from "@/lib/event/Event";
import { checkIfExpired, type ExpiryStatus } from "@/lib/expiry";
import { zineDisplay, zineMono } from "@/lib/fonts";


interface EventCardProps {
  event: Event;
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

const priceFormat = new Intl.NumberFormat(LOCALE, {
  style: "currency",
  currency: "CAD",
  currencyDisplay: "narrowSymbol", // "$" instead of "CA$"
});

//Price format
function formatPrice(price?: number): string | null {
  if (price === undefined) return null;

  return price === 0 ? "Free" : priceFormat.format(price);
}



export function EventCard({event}: EventCardProps){
  const title = event.title?.trim() || "Untitled event"
  const price = formatPrice(event.price)
  const status = checkIfExpired(event.startTime, event.endTime)
  // With no date, "Ends soon" would be misleading, so say the event is still to come.
  const statusLabel = !event.startTime && !event.endTime && status === "warning"
    ? "Coming soon"
    : { success: "Upcoming", warning: "Ends soon", error: "Expired" }[status]

  return (
    <Link
      href={`/places/${event.place?.id}`}
      className={`${zineDisplay.className} block border-2 border-[#F3EEE3] bg-[#070D1C] p-4 text-[#F3EEE3] shadow-[6px_6px_0_#ED1B2F] transition-[translate,box-shadow] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[8px_8px_0_#ED1B2F] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ED1B2F]`}
    >
      <div className="relative">
        {/* Striped block stands in for the photo of the Event */}
        <div
          aria-hidden="true"
          className="h-28 border-2 border-[#F3EEE3] bg-[repeating-linear-gradient(-45deg,#131C33_0_8px,#0C1428_8px_16px)]"
        />
        <StatusStamp status={status} label={statusLabel} />
      </div>

      <div className="mt-8 flex flex-col gap-3">
        <p className="text-base font-extrabold uppercase text-[#FF5A69]">
          Event
        </p>
        <h3 className="break-words text-[34px] font-extrabold uppercase leading-[0.9] tracking-[-0.04em]">
          <ZineName name={title} />
        </h3>
        <div className="flex flex-wrap items-center gap-2 text-[15px] font-bold">
          {price ? (
            <span className="bg-[#F3EEE3] px-2.5 py-1.5 text-[#070D1C]">{price}</span>
          ) : (
            <span className="border-2 border-[#8E97AE] px-2.5 py-1 text-[#BFC5D3]">Price TBA</span>
          )}
        </div>
        <Dates start={event.startTime} end={event.endTime} />
        <p className={`${zineMono.className} break-words text-sm text-[#BFC5D3]`}>
          {event.place?.name ? `Place: ${event.place.name}` : "Place TBA"}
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
      <dt className={`${zineDisplay.className} flex w-16 shrink-0 items-center text-sm font-bold uppercase text-[#F3EEE3]`}>
        {label}:
      </dt>
      <dd className="flex flex-1 flex-wrap items-baseline justify-between gap-x-3 text-lg font-bold leading-tight">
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

export function EventCardGrid({ events }: { events: Event[] }) {
  return (
    <div className="grid grid-cols-1 gap-3 p-4 sm:grid-cols-2">
      {events.map((event) => (
        <EventCard key={event.id} event={event} />
      ))}
    </div>
  );
}




export default EventCard;