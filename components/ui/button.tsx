import Link from "next/link";
import { cn } from "@/lib/utils";
import { ReactNode } from "react";

type Props = {
  children: ReactNode;
  href?: string;
  className?: string;
};

const classes = "inline-flex items-center justify-center rounded-xl bg-cyan-500 px-4 py-2 font-medium text-slate-950 transition hover:bg-cyan-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300";

export function Button({ children, href, className }: Props) {
  if (href) {
    return (
      <Link href={href} className={cn(classes, className)}>
        {children}
      </Link>
    );
  }

  return <button className={cn(classes, className)}>{children}</button>;
}
