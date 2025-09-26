import { type SVGProps } from "react";

export function AppLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M21 10V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h7" />
      <path d="M14 15c0-1.1.9-2 2-2h3l-3-3-3 3h3c-1.1 0-2 .9-2 2v4c0 1.1.9 2 2 2h3l-3 3-3-3h3c-1.1 0-2-.9-2-2v-4Z" />
    </svg>
  );
}
