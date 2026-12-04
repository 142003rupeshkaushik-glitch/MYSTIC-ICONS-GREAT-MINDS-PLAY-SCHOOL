import Image from "next/image";
import type { GalleryItem } from "@/lib/constants";
import { Scene } from "../illustrations/Scenes";
import { cn } from "@/lib/cn";

/**
 * Shows the real school photo configured in lib/constants.ts. Falls back to a
 * clearly labelled illustration only if no photo has been set.
 */
export function PhotoOrScene({
  item,
  sizes,
  className,
  fit = "cover",
  preload = false,
}: {
  item: GalleryItem;
  sizes: string;
  className?: string;
  fit?: "cover" | "contain";
  preload?: boolean;
}) {
  return (
    <div className={cn("relative h-full w-full overflow-hidden", className)}>
      {item.photo ? (
        <Image
          src={item.photo}
          alt={item.alt}
          fill
          sizes={sizes}
          preload={preload}
          className={fit === "contain" ? "object-contain" : "object-cover"}
          style={fit === "cover" && item.position ? { objectPosition: item.position } : undefined}
        />
      ) : (
        <>
          <Scene kind={item.scene ?? "classroom"} className="h-full w-full" title={`Illustration: ${item.alt}`} />
          <span className="absolute left-3 top-3 rounded-full border-2 border-ink bg-white/95 px-2.5 py-0.5 text-xs font-bold text-ink">
            Illustration
          </span>
        </>
      )}
    </div>
  );
}
