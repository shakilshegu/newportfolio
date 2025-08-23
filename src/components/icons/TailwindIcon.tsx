import type { SVGProps } from "react";

const Component = (props: SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 120 120" {...props}>
    <defs>
      <linearGradient id="tailwindGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#06B6D4" />
        <stop offset="100%" stopColor="#3B82F6" />
      </linearGradient>
    </defs>
    <path
      fill="url(#tailwindGradient)"
      d="M60 20c-13.33 0-21.67 6.67-25 20 5-6.67 10.83-9.17 17.5-7.5 3.81.95 6.54 3.71 9.56 6.77C67.84 45.05 74.17 50 85 50c13.33 0 21.67-6.67 25-20-5 6.67-10.83 9.17-17.5 7.5-3.81-.95-6.54-3.71-9.56-6.77C77.16 24.95 70.83 20 60 20zM35 50c-13.33 0-21.67 6.67-25 20 5-6.67 10.83-9.17 17.5-7.5 3.81.95 6.54 3.71 9.56 6.77C42.84 75.05 49.17 80 60 80c13.33 0 21.67-6.67 25-20-5 6.67-10.83 9.17-17.5 7.5-3.81-.95-6.54-3.71-9.56-6.77C52.16 54.95 45.83 50 35 50z"
    />
  </svg>
);

export default Component;