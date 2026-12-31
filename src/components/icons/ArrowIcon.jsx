/** Long arrow with curved barbs, on "Read the story" */
export default function ArrowIcon({ className }) {
  return (
    <svg
      viewBox="0 0 24 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={className}
    >
      <path d="M1 10h22M14.5 1.2C15 5.5 18.4 10 23 10c-4.6 0-8 4.5-8.5 8.8" />
    </svg>
  );
}
