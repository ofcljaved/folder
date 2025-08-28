import { cn } from "@/lib/utils";

export function FolderBack() {
  return (
    <div className="grid grid-rows-subgrid grid-cols-subgrid col-span-full row-span-full">
      <div
        className={cn(
          "[--_size:calc(--spacing(2)*2)]",
          "bg-yellow-600 rounded-lg col-span-full rounded-tl-none row-start-2 row-end-4",
          "before:absolute before:aspect-square before:w-(--_size) before:-left-[2px] before:bottom-0 before:-rotate-90",
          "before:col-start-2 before:row-start-1 before:row-end-2 folder",
          "after:absolute after:bg-inherit after:rounded-tl-lg after:rounded-tr-3xl",
          "after:col-start-1 after:col-end-2 after:row-start-1 after:row-end-2 after:inset-0 after:-bottom-2",
        )}
      />
    </div>
  );
}
