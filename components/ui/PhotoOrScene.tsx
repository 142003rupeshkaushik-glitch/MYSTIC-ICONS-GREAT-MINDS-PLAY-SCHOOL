import Image from "next/image";
import type { GalleryItem } from "@/lib/constants";
import { Scene } from "../illustrations/Scenes";
import { cn } from "@/lib/cn";

/**
 * Shows a real school photo when one is configured in lib/constants.ts,
 * otherwise an illustration that is clearly labelled as such.
 */
export function PhotoOrScene({
  item,
  sizes,
  className,
  showBadge = true,
}: {
  item: GalleryItem;
  sizes: string;
  className?: string;
  showBadge?: boolean;
}) {
  return (
    <div className={cn("relative h-full w-full overflow-hidden", className)}>
      {item.photo ? (
        <Image src={item.photo} alt={item.alt} fill sizes={sizes} className="object-cover" />
      ) : (
        <>
          <Scene kind={item.scene} className="h-full w-full" title={`Illustration: ${item.alt}`} />
          {showBadge && (
            <span className="absolute left-3 top-3 rounded-full border-2 border-ink bg-white/95 px-2.5 py-0.5 text-xs font-bold text-ink">
              Illustration
            </span>
          )}
        </>
      )}
    </div>
  );
}
