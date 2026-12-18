interface FramedImageProps {
  src: string;
  alt: string;
  fit?: 'cover' | 'contain';
  className?: string;
  eager?: boolean;
}

/**
 * Viewer-correct image framing. 'cover' fills the frame (landscape art).
 * 'contain' shows the whole picture proportionally — nothing cropped —
 * with a soft blurred backdrop of the same image filling leftover space,
 * so portrait photos never render as a slice through the middle.
 */
export function FramedImage({ src, alt, fit = 'cover', className = '', eager = false }: FramedImageProps) {
  if (fit === 'contain') {
    return (
      <span className={`relative block h-full w-full overflow-hidden ${className}`}>
        <img
          src={src}
          alt=""
          aria-hidden="true"
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          draggable={false}
          referrerPolicy="no-referrer"
          className="pointer-events-none absolute inset-0 h-full w-full scale-110 select-none object-cover opacity-70 blur-xl"
        />
        <img
          src={src}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          draggable={false}
          referrerPolicy="no-referrer"
          className="relative z-10 h-full w-full object-contain object-center"
        />
      </span>
    );
  }
  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      draggable={false}
      referrerPolicy="no-referrer"
      className={`h-full w-full object-cover ${className}`}
    />
  );
}
