import type { MediaAssetSpec } from '@/content/practitioner';
import { cn, withBasePath } from '@/lib/utils';

export interface MediaPlaceholderProps {
  asset: Pick<MediaAssetSpec, 'src' | 'alt' | 'aspectRatio' | 'status'>;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
}

const ratioClass: Record<MediaAssetSpec['aspectRatio'], string> = {
  '4/5': 'aspect-[4/5]',
  '3/2': 'aspect-[3/2]',
  '16/10': 'aspect-[16/10]',
};

/**
 * 真實相片上線前不輸出空白米色佔位矩形；
 * 一旦素材就緒並將 status 設為 'ready'，即按預留比例顯示圖片。
 */
export function MediaPlaceholder({
  asset,
  className,
  imgClassName,
  priority = false,
}: MediaPlaceholderProps) {
  if (asset.status !== 'ready') {
    return null;
  }

  return (
    <figure className={cn('overflow-hidden', className)}>
      <img
        src={withBasePath(asset.src)}
        alt={asset.alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        className={cn(
          'h-full w-full object-cover object-top',
          ratioClass[asset.aspectRatio],
          imgClassName,
        )}
      />
    </figure>
  );
}
