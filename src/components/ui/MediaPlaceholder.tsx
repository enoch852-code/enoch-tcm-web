import type { MediaAssetSpec } from '@/content/practitioner';
import { cn, withBasePath } from '@/lib/utils';

export interface MediaPlaceholderProps {
  asset: Pick<MediaAssetSpec, 'src' | 'alt' | 'caption' | 'aspectRatio' | 'status'>;
  className?: string;
  priority?: boolean;
  tone?: 'rice' | 'stone';
}

const ratioClass: Record<MediaAssetSpec['aspectRatio'], string> = {
  '4/5': 'aspect-[4/5]',
  '3/2': 'aspect-[3/2]',
  '16/10': 'aspect-[16/10]',
};

export function MediaPlaceholder({
  asset,
  className,
  priority = false,
  tone = 'rice',
}: MediaPlaceholderProps) {
  if (asset.status === 'ready') {
    return (
      <figure className={cn('overflow-hidden', className)}>
        <img
          src={withBasePath(asset.src)}
          alt={asset.alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          className={cn('h-full w-full object-cover', ratioClass[asset.aspectRatio])}
        />
      </figure>
    );
  }

  return (
    <figure
      className={cn(
        'flex items-center justify-center px-6 text-center',
        tone === 'stone' ? 'bg-[#EAE2D6]' : 'bg-rice',
        ratioClass[asset.aspectRatio],
        className,
      )}
      role="img"
      aria-label={asset.alt}
    >
      <figcaption className="text-xs tracking-[0.12em] text-ink-soft">
        {asset.caption}
      </figcaption>
    </figure>
  );
}
