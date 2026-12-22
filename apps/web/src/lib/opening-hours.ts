import type { OpeningPeriod, Weekday } from '@/lib/place/place';

const DAY_NAMES = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] as const;
const WEEKDAYS: Weekday[] = [1, 2, 3, 4, 5, 6, 7];
const START_OF_DAY = '00:00';
const END_OF_DAY = '24:00';

function toHoursAndMinutes(time: string): string {
  return time.slice(0, 5);
}

function nextWeekday(day: Weekday): Weekday {
  return ((day % 7) + 1) as Weekday;
}

function joinOvernightPeriods(periods: OpeningPeriod[]): OpeningPeriod[] {
  const normalized = periods.map((period) => ({
    ...period,
    opensAt: toHoursAndMinutes(period.opensAt),
    closesAt: toHoursAndMinutes(period.closesAt),
  }));
  const continuations = new Map<OpeningPeriod, OpeningPeriod>();
  const consumed = new Set<OpeningPeriod>();

  for (const period of normalized) {
    if (period.closesAt !== END_OF_DAY) {
      continue;
    }
    const continuation = normalized.find(
      (candidate) =>
        candidate.weekday === nextWeekday(period.weekday) &&
        candidate.opensAt === START_OF_DAY &&
        candidate.closesAt !== END_OF_DAY &&
        !consumed.has(candidate),
    );
    if (continuation) {
      continuations.set(period, continuation);
      consumed.add(continuation);
    }
  }

  return normalized
    .filter((period) => !consumed.has(period))
    .map((period) => {
      const continuation = continuations.get(period);
      return continuation ? { ...period, closesAt: continuation.closesAt } : period;
    });
}

function formatTime(time: string): string {
  const [hours, minutes] = time.split(':').map(Number);
  const suffix = hours % 24 < 12 ? 'a.m.' : 'p.m.';
  const hour12 = hours % 12 === 0 ? 12 : hours % 12;
  return `${hour12}:${String(minutes).padStart(2, '0')} ${suffix}`;
}

function formatPeriod({ opensAt, closesAt }: OpeningPeriod): string {
  if (opensAt === START_OF_DAY && closesAt === END_OF_DAY) {
    return 'Open 24 hours';
  }
  return `${formatTime(opensAt)}–${formatTime(closesAt)}`;
}

function formatDays(first: Weekday, last: Weekday): string {
  const firstName = DAY_NAMES[first - 1];
  return first === last ? firstName : `${firstName}–${DAY_NAMES[last - 1]}`;
}

export function formatOpeningHours(periods: OpeningPeriod[]): string[] {
  const joined = joinOvernightPeriods(periods);
  const daySummaries = WEEKDAYS.map((weekday) =>
    joined
      .filter((period) => period.weekday === weekday)
      .sort((a, b) => a.opensAt.localeCompare(b.opensAt))
      .map(formatPeriod)
      .join(', '),
  );

  const lines: string[] = [];
  let start = 0;
  for (let index = 1; index <= WEEKDAYS.length; index += 1) {
    if (index < WEEKDAYS.length && daySummaries[index] === daySummaries[start]) {
      continue;
    }
    if (daySummaries[start] !== '') {
      lines.push(`${formatDays(WEEKDAYS[start], WEEKDAYS[index - 1])} ${daySummaries[start]}`);
    }
    start = index;
  }
  return lines;
}
