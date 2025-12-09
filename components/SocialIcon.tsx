import { LucideIcon } from "lucide-react";
import Link from "next/link";

type SocialIconProps = {
  icon: LucideIcon;
  label: string;
  href?: string;
};

export function SocialIcon({ icon: Icon, label, href = "#" }: SocialIconProps) {
  return (
    <Link
      href={href}
      aria-label={label}
      className="group inline-flex h-11 w-11 items-center justify-center rounded-lg border border-gray-800 bg-gray-900/70 transition hover:border-c9-accent hover:text-c9-accent"
    >
      <Icon className="h-5 w-5 transition-transform duration-200 group-hover:-translate-y-0.5" />
    </Link>
  );
}

