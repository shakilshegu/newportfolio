import type { SVGProps } from "react";

const Component = (props: SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 120 120" {...props}>
    <rect width="120" height="120" fill="#000" rx="8"/>
    <path
      fill="#fff"
      d="M15 35h90v8H15zm0 16h90v8H15zm0 16h60v8H15zm0 16h75v8H15z"
    />
    <path
      fill="#fff"
      d="M20 25h15v6H20zm20 0h15v6H40zm20 0h15v6H60zm20 0h15v6H80z"
    />
    <path
      fill="#fff"
      d="M15 95h90c2.8 0 5-2.2 5-5V30c0-2.8-2.2-5-5-5H15c-2.8 0-5 2.2-5 5v60c0 2.8 2.2 5 5 5z"
      opacity="0.1"
    />
    <text
      x="60"
      y="70"
      textAnchor="middle"
      fill="#fff"
      fontSize="16"
      fontFamily="monospace"
      fontWeight="bold"
    >
      EXPRESS
    </text>
  </svg>
);

export default Component;