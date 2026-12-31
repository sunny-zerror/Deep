/** Bold magnifier, on the Utility question bar */
export default function SearchIcon({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="3.4"
      strokeLinecap="round"
      aria-hidden
      className={className}
    >
      <circle cx="10" cy="10" r="7" />
      <path d="m15.5 15.5 6 6" />
    </svg>
  );
}
