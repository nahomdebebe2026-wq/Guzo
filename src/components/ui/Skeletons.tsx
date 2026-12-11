export function DestinationCardSkeleton() {
  return (
    <div className="rounded-3xl overflow-hidden border border-[#1C1E1C]/8 dark:border-[#F4EFE6]/10 bg-[#F1EBE1]/50 dark:bg-[#18201B] animate-pulse">
      <div className="aspect-[4/3] w-full bg-[#1C1E1C]/10 dark:bg-[#F4EFE6]/10" />
      <div className="p-5 space-y-3">
        <div className="h-3 w-32 rounded bg-[#1C1E1C]/10 dark:bg-[#F4EFE6]/10" />
        <div className="h-6 w-48 rounded bg-[#1C1E1C]/12 dark:bg-[#F4EFE6]/12" />
        <div className="h-4 w-full rounded bg-[#1C1E1C]/8 dark:bg-[#F4EFE6]/8" />
        <div className="h-4 w-2/3 rounded bg-[#1C1E1C]/8 dark:bg-[#F4EFE6]/8" />
      </div>
    </div>
  );
}
