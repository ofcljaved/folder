import { cn } from "@/lib/utils";

const data = ["cohort-1", "cohort-2", "cohort-3", "super-30", "super-30 2.0"];

export function FolderFiles() {
  return (
    <div className={cn(
      "grid grid-rows-subgrid grid-cols-subgrid col-span-full row-span-full",
      "transform-3d",
    )}>
      {data.map((item, index) => (
        <div
          key={index}
          style={{ "--factor": index } as React.CSSProperties}
          className={cn(
            "threed-file",
            "transform-3d transition-all duration-300 ease-in-out",
            "bg-white rounded-lg row-start-2 col-span-full row-end-4 mx-4 mt-3 shadow-md origin-bottom border",
            "text-center capitalize font-black text-xl text-neutral-300 py-1"
          )}
        >
          <span>{item}</span>
        </div>
      ))}
    </div>
  );
}
