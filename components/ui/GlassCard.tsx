import React from "react";
import { cn } from "@/lib/utils";

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  glow?: boolean;
  hoverEffect?: boolean;
}

export const GlassCard: React.FC<GlassCardProps> = ({
  children,
  className,
  glow = false,
  hoverEffect = false,
  ...props
}) => {
  return (
    <div
      className={cn(
        "glass-card rounded-2xl p-6 transition-all duration-300 relative overflow-hidden",
        hoverEffect && "hover:border-brand-orange/40 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-orange/10",
        glow && "before:absolute before:inset-0 before:bg-gradient-brand-glow before:opacity-50 before:blur-xl before:-z-10",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};
