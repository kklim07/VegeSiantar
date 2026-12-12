import type { PhotoReference } from '../content/site';

type PhotoSlotProps = {
  photo: Readonly<PhotoReference>;
  priority?: boolean;
  className?: string;
};

export function PhotoSlot({ photo, priority = false, className = '' }: PhotoSlotProps) {
  if (photo.src) {
    return (
      <img
        className={`photo-slot__image ${className}`.trim()}
        src={photo.src}
        alt={photo.alt}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
      />
    );
  }

  return (
    <div className={`photo-slot photo-slot--placeholder ${className}`.trim()} role="img" aria-label={photo.label}>
      <span className="photo-slot__mark" aria-hidden="true">
        ✦
      </span>
      <strong>{photo.label}</strong>
      <span>Foto asli akan ditambahkan di sini.</span>
    </div>
  );
}
