import { Link } from "react-router-dom";

export const Brand = () => (
  <Link to="/home" className="brand" aria-label="Dream Streams home">
    <svg
      aria-hidden="true"
      viewBox="0 0 46 40"
      fill="none"
      stroke="currentColor"
      strokeWidth="4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 9v22M11 5v30M18 10v20M25 16v8" />
      <path d="M22 4l16 10q9 6 0 12L22 36" stroke="var(--peach)" />
    </svg>
    Dream<span>Streams</span>
  </Link>
);
