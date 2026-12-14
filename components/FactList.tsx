import { cn } from "@/lib/cn";

export function FactList({
  items,
  dark = false,
}: {
  items: { label: string; value: string }[];
  dark?: boolean;
}) {
  return (
    <dl className={cn("border-b", dark ? "border-white/20" : "border-line")}>
      {items.map((item) => (
        <div
          key={item.label}
          className={cn(
            "grid gap-x-4 gap-y-1 border-t py-[18px] sm:grid-cols-[8em_1fr]",
            dark ? "border-white/20" : "border-line"
          )}
        >
          <dt className="font-bold">{item.label}</dt>
          <dd className={dark ? "text-mist" : "text-soft"}>{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}
