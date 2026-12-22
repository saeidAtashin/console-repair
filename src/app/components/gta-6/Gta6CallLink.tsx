import type { ComponentProps, ReactNode } from "react";
import { Phone } from "lucide-react";

import TrackedPhoneLink from "@/app/components/tracking/TrackedPhoneLink";

type Props = Omit<ComponentProps<typeof TrackedPhoneLink>, "children"> & {
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
};

const VARIANT_CLASS = {
  primary:
    "bg-linear-to-l from-fuchsia-500 via-pink-500 to-orange-400 text-white shadow-[0_10px_30px_-12px_rgba(236,72,153,0.7)] hover:brightness-110",
  secondary:
    "border border-white/20 bg-white/5 text-white hover:border-fuchsia-300/50 hover:bg-white/10",
  ghost:
    "border border-white/10 bg-black/30 text-zinc-100 hover:border-orange-300/40 hover:bg-white/5",
} as const;

export default function Gta6CallLink({
  children,
  className = "",
  variant = "primary",
  ...props
}: Props) {
  return (
    <TrackedPhoneLink
      {...props}
      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-extrabold transition duration-300 ${VARIANT_CLASS[variant]} ${className}`}
    >
      <Phone className="h-4 w-4" aria-hidden />
      {children}
    </TrackedPhoneLink>
  );
}
