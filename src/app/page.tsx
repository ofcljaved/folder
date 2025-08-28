import { cn } from "@/lib/utils";

export default function Page() {
  return (
    <main className="relative z-10 grid min-h-svh place-items-center">
      <div className="relative grid grid-cols-[.8fr_1fr] grid-rows-[10%_7.5%_1fr] max-w-xs w-full aspect-[1.2/1]">
        <div
          className={cn(
            "[--_size:calc(--spacing(2)*2)]",
            "bg-yellow-600 rounded-lg col-span-full rounded-tl-none row-start-2 row-end-4",
            "before:absolute before:aspect-square before:w-(--_size) before:-left-[2px] before:bottom-0 before:-rotate-90",
            "before:col-start-2 before:row-start-1 before:row-end-2 folder",
            "after:absolute after:bg-inherit after:rounded-tl-lg after:rounded-tr-3xl",
            "after:col-start-1 after:col-end-2 after:row-start-1 after:row-end-2 after:inset-0",
          )}
        />
        <div
          className={cn(
            "[--_size:calc(--spacing(2.7))]",
            "bg-yellow-400 rounded-lg col-span-full rounded-tr-none row-start-3 row-end-4",
            "before:absolute before:aspect-square before:w-(--_size) before:-right-[2px] before:bottom-0 before:rotate-180",
            "before:col-start-1 before:col-end-2 before:row-start-2 before:row-end-3 folder-front",
            "after:absolute after:bg-inherit after:rounded-tr-lg after:rounded-tl-2xl",
            "after:col-start-2 after:row-start-2 after:row-end-3 after:inset-0 after:top-1",
          )}
        />
      </div>
    </main>
  );
}
