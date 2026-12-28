import type { ImageLoaderProps } from "next/image";

/** Every size a page asks for is written at build time by `scripts/images.mjs`, which reads the size back from this address. */
export default function imageLoader({ src, width }: ImageLoaderProps) {
  return src.endsWith(".svg") ? src : `/_img${src}.${width}.webp`;
}
