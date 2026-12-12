export default function SilverDivider({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`my-5 flex items-center justify-center gap-3.5 ${className}`}
    >
      <span className="h-px w-14 sm:w-24 bg-gradient-to-r from-transparent via-[#8ea4b8]/70 to-[#c6d7e6]/80" />
      <span className="h-2.5 w-2.5 rotate-45 bg-[#dceaf6] shadow-[0_0_12px_rgba(220,234,246,0.8)]" />
      <span className="h-px w-14 sm:w-24 bg-gradient-to-l from-transparent via-[#8ea4b8]/70 to-[#c6d7e6]/80" />
    </div>
  );
}
