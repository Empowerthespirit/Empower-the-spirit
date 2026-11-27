export function SocialIcon({ name }: { name: string }) {
  const common = {
    viewBox: "0 0 24 24",
    className: "size-5",
    "aria-hidden": true as const,
  };

  if (name === "Instagram") {
    return (
      <svg {...common} fill="none" stroke="url(#instagram)" strokeWidth="1.8">
        <defs>
          <linearGradient id="instagram" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor="#f9ce34" />
            <stop offset="45%" stopColor="#ee2a7b" />
            <stop offset="100%" stopColor="#6228d7" />
          </linearGradient>
        </defs>
        <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
        <circle cx="12" cy="12" r="3.6" />
        <circle cx="17.2" cy="6.8" r="0.9" fill="url(#instagram)" stroke="none" />
      </svg>
    );
  }

  if (name === "YouTube") {
    return (
      <svg {...common}>
        <path
          fill="#ff0000"
          d="M22.5 12.2s0-3-.4-4.3c-.2-.9-.9-1.6-1.8-1.8C18.8 5.7 12 5.7 12 5.7s-6.8 0-8.3.4c-.9.2-1.6.9-1.8 1.8C1.5 9.2 1.5 12.2 1.5 12.2s0 3 .4 4.3c.2.9.9 1.6 1.8 1.8 1.5.4 8.3.4 8.3.4s6.8 0 8.3-.4c.9-.2 1.6-.9 1.8-1.8.4-1.3.4-4.3.4-4.3z"
        />
        <path fill="#ffffff" d="M10 15.2V9.2l5.4 3-5.4 3z" />
      </svg>
    );
  }

  return (
    <svg {...common} fill="#0a66c2">
      <path d="M4.7 3.4a2.1 2.1 0 1 0 .1 4.2 2.1 2.1 0 0 0-.1-4.2zM3.1 9h3.3v12H3.1zM10 9h3.2v1.6h.1c.4-.8 1.5-1.7 3.2-1.7 3.4 0 4 2.2 4 5.1V21H17v-5.2c0-1.2 0-2.8-1.7-2.8s-2 1.3-2 2.7V21H10z" />
    </svg>
  );
}
