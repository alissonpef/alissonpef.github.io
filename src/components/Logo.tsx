export function Logo({ size = 44 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Left code bracket < */}
      <path
        d="M21 25L12 31.5L19.5 36.5"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      {/* Stylized A */}
      <path
        d="M19 48L31.5 14L38.5 32"
        stroke="currentColor"
        strokeWidth="3.4"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      {/* Curved crossbar sweeping right into leg */}
      <path
        d="M26.5 34.5H39C46 34.5 50 38.5 50 45.5V48"
        stroke="currentColor"
        strokeWidth="3.4"
        strokeLinecap="square"
      />
      {/* Right code bracket > */}
      <path
        d="M36 40.5L43 44.5L36 48.5"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
    </svg>
  );
}
