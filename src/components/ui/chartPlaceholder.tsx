// components/ChartPlaceholder.tsx
import { theme } from "@/Thems";

export default function ChartPlaceholder({ title }: { title: string }) {
  return (
    <div
      className={`flex h-56 items-center justify-center rounded-lg border border-dashed border-[${theme.colors.accent}] text-[${theme.colors.tertiary}]`}
    >
      {title} (Integrate chart lib like Recharts/Chart.js later)
    </div>
  );
}
