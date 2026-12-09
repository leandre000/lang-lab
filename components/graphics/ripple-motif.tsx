export function RippleMotif() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 360 360"
      fill="none"
      className="pointer-events-none absolute -top-16 -right-16 h-[340px] w-[340px] opacity-[0.18]"
    >
      <circle cx="180" cy="180" r="46" stroke="#117A73" strokeWidth="1.5" />
      <circle cx="180" cy="180" r="88" stroke="#117A73" strokeWidth="1.2" strokeDasharray="4 4" />
      <circle cx="180" cy="180" r="132" stroke="#117A73" strokeWidth="1" />
      <circle cx="180" cy="180" r="174" stroke="#F0A63C" strokeWidth="1" strokeDasharray="6 6" />
    </svg>
  );
}
