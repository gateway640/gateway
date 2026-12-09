import {
  Truck,
  ShieldCheck,
  Flower2,
  Factory,
  HeartHandshake,
  Globe,
  Code2,
  Sparkles,
} from "lucide-react";

const CLIENT_LOGOS = [
  { name: "Harsha Worldwide", icon: Truck },
  { name: "Purpose Pest Control", icon: ShieldCheck },
  { name: "Santhu Events", icon: Flower2 },
  { name: "Alphaa Industrial", icon: Factory },
  { name: "Future Wings Trust", icon: HeartHandshake },
  { name: "Vizag Digital Hub", icon: Globe },
  { name: "Hyderabad IT Desk", icon: Code2 },
  { name: "Kakinada Web Studio", icon: Sparkles },
];

export function LogoMarquee() {
  const repeated = [...CLIENT_LOGOS, ...CLIENT_LOGOS];

  return (
    <section
      aria-label="Trusted Clients and Regional Hubs"
      className="py-10 sm:py-12 border-b border-[#ECEFF3] overflow-hidden bg-white"
    >
      <div className="animate-gw-marquee flex items-center gap-12 sm:gap-16">
        {repeated.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={`${item.name}-${idx}`}
              className="flex items-center gap-2.5 text-[#8A9099] hover:text-[#4B5563] transition-colors shrink-0 select-none"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#F3F4F6] text-[#8A9099]">
                <Icon className="h-3.5 w-3.5" />
              </span>
              <span className="text-[15px] font-semibold tracking-tight">
                {item.name}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
