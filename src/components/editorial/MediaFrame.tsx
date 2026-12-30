import Image from "next/image";

import { mediaAssets } from "@/content/media/assets";
import { cn } from "@/lib/utils/cn";

interface MediaFrameProps {
  assetId: string;
  /** Rendered width hint for responsive image selection. */
  sizes: string;
  /** Must set an aspect ratio or height so the frame never shifts layout. */
  className: string;
  /** Placement in the parent layout. */
  wrapperClassName?: string;
  /** Hero image only. */
  preload?: boolean;
}

/** An approved photograph, or a labelled frame reserving its space. */
export function MediaFrame({
  assetId,
  sizes,
  className,
  wrapperClassName,
  preload,
}: MediaFrameProps) {
  const asset = mediaAssets.find(({ id }) => id === assetId);
  if (!asset) return null;

  const frame = cn(
    "relative w-full overflow-hidden bg-brand-pale-green",
    className,
  );

  if (!asset.src || asset.usagePermission !== "approved") {
    return (
      <div className={wrapperClassName}>
        <div
          className={cn(
            frame,
            "border-brand-muted-green/30 flex items-end border p-4",
          )}
        >
          <p className="type-caption text-brand-deep-green">
            {asset.placeholder}
          </p>
        </div>
      </div>
    );
  }

  return (
    <figure className={wrapperClassName}>
      <div className={frame}>
        <Image
          src={asset.src}
          alt={asset.alt.en}
          fill
          sizes={sizes}
          preload={preload}
          className="object-cover"
          style={{ objectPosition: asset.focalPoint }}
        />
      </div>
      {(asset.caption || asset.credit) && (
        <figcaption className="type-caption mt-2">
          {[asset.caption?.en, asset.credit].filter(Boolean).join(" — ")}
        </figcaption>
      )}
    </figure>
  );
}
