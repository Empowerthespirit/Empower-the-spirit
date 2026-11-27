import { cn } from "@/lib/utils";

export function PhotoSlot({
  label,
  className,
}: {
  label: string;
  className?: string;
}) {
  return (
    <div
      role="img"
      aria-label={label}
      className={cn(
        "flex items-center justify-center bg-muted text-muted-foreground",
        className,
      )}
    >
      <span className="px-3 text-center text-xs font-semibold tracking-[0.16em] uppercase">
        {label}
      </span>
    </div>
  );
}
