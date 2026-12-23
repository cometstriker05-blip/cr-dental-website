import Image from "next/image";
import { showEmptySlots } from "@/content/site";
import { photo } from "@/lib/media";

type Props = {
  /** File name in public/media, without its type. Drop the file in and it appears here. */
  name: string;
  /** What belongs here, in words the person sending the photo understands. */
  what: string;
  size: string;
  alt: string;
  sizes: string;
  className?: string;
  priority?: boolean;
  /** Shown instead of the empty frame until the photo arrives. */
  children?: React.ReactNode;
};

/** A place for a photo: the photo once it exists, and until then a note of what's needed. */
export function Slot({ name, what, size, alt, sizes, className = "", priority, children }: Props) {
  const src = photo(name);
  return (
    <div className={`slot ${className}`} data-empty={src ? undefined : ""}>
      {src ? (
        <Image src={src} alt={alt} fill sizes={sizes} preload={priority} />
      ) : (
        children ?? (showEmptySlots && (
          <p className="slot-note">
            <strong>{what}</strong>
            <span>{size} px</span>
            <code>{name}.jpg</code>
          </p>
        ))
      )}
    </div>
  );
}
