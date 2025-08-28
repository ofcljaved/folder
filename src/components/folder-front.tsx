import { cn } from "@/lib/utils";

export function FolderFront() {
  return (
    <div className={cn(
      "threed-front",
      "grid grid-rows-subgrid grid-cols-subgrid col-span-full row-span-full",
      "transform-3d transition-all duration-300 ease-in-out origin-bottom",
    )}>
      <div
        className={cn(
          "[--_size:calc(--spacing(2.7))]",
          "bg-yellow-400 rounded-lg col-span-full rounded-tr-none row-start-3 row-end-4",
          "before:absolute before:aspect-square before:w-(--_size) before:-right-[2px] before:bottom-0 before:rotate-180",
          "before:col-start-1 before:col-end-2 before:row-start-2 before:row-end-3 folder-front",
          "after:absolute after:bg-inherit after:rounded-tr-lg after:rounded-tl-2xl",
          "after:col-start-2 after:row-start-2 after:row-end-3 after:inset-0 after:top-1 after:-bottom-2",
        )}
      >
        <span className="inline-block text-3xl font-black text-neutral-700 py-2 px-4 w-full text-end">Students</span>
      </div>
    </div>
  );
}
