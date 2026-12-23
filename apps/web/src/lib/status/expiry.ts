// How close (before a start or an end) counts as "soon".
const SOON_WINDOW_MS = 24 * 60 * 60 * 1000;

// With a start but no end, how long after the start it stops showing as "Started" and counts as expired.
const STARTED_MAX_MS = 7 * 24 * 60 * 60 * 1000;

export type ExpiryStatus = "success" | "warning" | "error";

export type Expiry = {
  status: ExpiryStatus | "neutral";
  label: string;
};

// Only the dates we actually have are used; a missing date is never assumed.
// green (success) = not started yet
// yellow (warning) = starts within a day, has started, or ends within a day
// red (error) = ended
// white (neutral) = no dates at all
export function checkIfExpired(start?: Date, end?: Date, now = new Date()): Expiry {
  const today = now.getTime();

  // Base case: Start and end
  if (start && end) {
    const msToStart = start.getTime() - today;
    const msToEnd = end.getTime() - today;
    if (msToEnd <= 0) return { status: "error", label: "Expired" };
    if (msToStart > SOON_WINDOW_MS) return { status: "success", label: "Upcoming" };
    if (msToStart > 0) return { status: "warning", label: "Starts soon" };
    if (msToEnd <= SOON_WINDOW_MS) return { status: "warning", label: "Ends soon" };
    return { status: "warning", label: "Active" };
  }

  // Case: Start but no end
  if (start) {
    const msToStart = start.getTime() - today;
    if (msToStart > SOON_WINDOW_MS) return { status: "success", label: "Upcoming" };
    if (msToStart > 0) return { status: "warning", label: "Starts soon" };
    if (-msToStart <= STARTED_MAX_MS) return { status: "warning", label: "Started" };
    return { status: "error", label: "Expired" };
  }

  // Case: End but no start
  if (end) {
    const msToEnd = end.getTime() - today;
    if (msToEnd <= 0) return { status: "error", label: "Expired" };
    if (msToEnd <= SOON_WINDOW_MS) return { status: "warning", label: "Ends soon" };
    return { status: "success", label: "Upcoming" };
  }

  // Case: No start or end.
  return { status: "neutral", label: "Coming soon" };
}
