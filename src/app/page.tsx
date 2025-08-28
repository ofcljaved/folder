import { FolderBack } from "@/components/folder-back";
import { FolderFiles } from "@/components/folder-files";
import { FolderFront } from "@/components/folder-front";
import { cn } from "@/lib/utils";

export default function Page() {
  return (
    <main className="relative z-10 grid min-h-svh place-items-center">
      <div
        className={cn(
          "threed",
          "relative grid grid-cols-[.8fr_1fr] grid-rows-[10%_7.5%_1fr] max-w-xs w-full aspect-[1.2/1]",
          "transform-3d transition-all duration-300 ease-in-out",
        )}>
        <FolderBack />
        <FolderFiles />
        <FolderFront />
      </div>
    </main>
  );
}
