import { zineMono } from "@/lib/fonts";
import type { ExpiryStatus } from "@/lib/status/expiry";

// "neutral" is for things with no dates yet ("Coming soon").
export type StampStatus = ExpiryStatus | "neutral";

type ExpiryStampProps = {
  status: StampStatus;
  label: string;
  className?: string; // lets each screen position the stamp
};

// The tilted rubber stamp, same look as FreshnessStamp, with the expiry statuses.
export function ExpiryStamp({ status, label, className = "" }: ExpiryStampProps) {
  const base = `${zineMono.className} inline-block -rotate-[8deg] border-[3px] bg-[#070D1C] px-2.5 py-1.5 text-[13px] font-bold uppercase ${className}`;

  if (status === "neutral") {
    return <div className={`${base} border-solid border-[#F3EEE3] text-[#F3EEE3]`}>{label}</div>;
  }
  if (status === "success") {
    return <div className={`${base} border-solid border-[#3FD39A] text-[#3FD39A]`}>✓ {label}</div>;
  }
  if (status === "warning") {
    return <div className={`${base} border-dashed border-[#F7C25A] text-[#F7C25A]`}>! {label}</div>;
  }
  return <div className={`${base} border-dashed border-[#FF5A69] text-[#FF5A69]`}>× {label}</div>;
}
