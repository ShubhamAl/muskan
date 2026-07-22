import { cn } from "@/lib/utils";
import { ReactNode } from "react";

export function Card({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "bg-card-bg border border-border-color rounded-xl overflow-hidden transition-all duration-300 hover:border-primary/50",
        className
      )}
    >
      {children}
    </div>
  );
}
