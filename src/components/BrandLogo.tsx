import Link from "next/link";

interface BrandLogoProps {
  variant?: "light" | "dark";
  href?: string;
}

export function BrandLogo({ variant = "light", href = "/" }: BrandLogoProps) {
  const isLight = variant === "light";

  return (
    <Link
      href={href}
      className="inline-flex items-center gap-2.5 group focus:outline-none"
      aria-label="Gateway Webs Home"
    >
      {/* Crisp geometric GW shield monogram echoing the Gateway Webs mark */}
      <span
        className={`flex h-9 w-9 items-center justify-center rounded-xl transition-transform duration-200 group-hover:scale-105 ${
          isLight
            ? "bg-white/15 backdrop-blur-sm border border-white/25 text-white"
            : "bg-[#0066CC] text-white shadow-sm"
        }`}
      >
        <svg
          viewBox="0 0 36 36"
          fill="none"
          className="h-5 w-5"
          aria-hidden="true"
        >
          <path
            d="M18 4C11.5 4 6.5 8.8 6.5 15.2C6.5 22.8 13.4 28.4 18 32C22.6 28.4 29.5 22.8 29.5 15.2C29.5 13.7 29.2 12.3 28.6 11"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M18 15.5H24.5C24.5 20 21.5 23.5 18 25.8C14.5 23.5 11.5 20 11.5 15.2C11.5 11.5 14.3 8.8 18 8.8C20.2 8.8 22.1 9.8 23.2 11.3"
            stroke={isLight ? "#D4FA4B" : "#D4FA4B"}
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`text-[17px] font-semibold tracking-[-0.02em] ${
            isLight ? "text-white" : "text-[#0D0F12]"
          }`}
        >
          Gateway Webs
        </span>
      </span>
    </Link>
  );
}
