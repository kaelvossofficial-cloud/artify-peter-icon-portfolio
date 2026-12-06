import React from "react";

interface PeterMarkProps {
  size?: number;
  className?: string;
  inverted?: boolean;
}

export function PeterMark({
  size = 34,
  className = "",
  inverted = false,
}: PeterMarkProps) {
  const outerFill = inverted ? "#F6F4EE" : "#111318";
  const innerFill = inverted ? "#111318" : "#F6F4EE";

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle cx="32" cy="32" r="30" fill={outerFill} />
      <path
        d="M22.5 14C20.3 14 18.8 15.9 18.8 19.6V27.6C17.8 29.3 17.2 31.3 17.2 33.4C17.2 42.1 23.8 48 32 48C40.2 48 46.8 42.1 46.8 33.4C46.8 31.3 46.2 29.3 45.2 27.6V19.6C45.2 15.9 43.7 14 41.5 14C39.2 14 37.8 16.2 37.5 19.8C35.8 19.3 33.9 19 32 19C30.1 19 28.2 19.3 26.5 19.8C26.2 16.2 24.8 14 22.5 14Z"
        fill={innerFill}
      />
      <path
        d="M22.2 34.8H29.4C29.4 37.1 27.8 38.8 25.8 38.8C23.8 38.8 22.2 37.1 22.2 34.8Z"
        fill={outerFill}
      />
      <path
        d="M34.6 34.8H41.8C41.8 37.1 40.2 38.8 38.2 38.8C36.2 38.8 34.6 37.1 34.6 34.8Z"
        fill={outerFill}
      />
    </svg>
  );
}
