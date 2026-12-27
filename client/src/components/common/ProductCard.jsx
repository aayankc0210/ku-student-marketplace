import { useState } from 'react'
import { Package } from 'lucide-react'
import { formatPrice } from '../../utils/format'

const CONDITION_STYLES = {
  New: 'border-[#6EE7B7]/25 bg-[#6EE7B7]/10 text-[#6EE7B7]',
  'Like New': 'border-[#6EE7B7]/25 bg-[#6EE7B7]/10 text-[#6EE7B7]',
  Good: 'border-[#FCD34D]/25 bg-[#FCD34D]/10 text-[#FCD34D]',
  Fair: 'border-[#94A3B8]/25 bg-[#94A3B8]/10 text-[#94A3B8]',
}

export default function ProductCard({
  item,
  image,
  imageUrl,
  title,
  price,
  category,
  condition,
  sellerName,
}) {
  const [imgFailed, setImgFailed] = useState(false)

  const resolvedImage = item?.imageUrl ?? imageUrl ?? image ?? ''
  const resolvedTitle = item?.title ?? title ?? 'Untitled item'
  const resolvedPrice = item?.price ?? price ?? 0
  const resolvedCategory = item?.category ?? category ?? ''
  const resolvedCondition = item?.condition ?? condition ?? ''
  const resolvedSeller = item?.sellerName ?? sellerName ?? ''

  const conditionClass =
    CONDITION_STYLES[resolvedCondition] ||
    'border-[#262630] bg-[#16161D] text-[#9CA3AF]'

  return (
    <article className="flex flex-col overflow-hidden rounded-md border border-[#262630] bg-[#0E0E13] transition-colors hover:border-[#363644] hover:bg-[#14141B]">
      <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#262630] bg-[#16161D]">
        {resolvedImage && !imgFailed ? (
          <img
            src={resolvedImage}
            alt={resolvedTitle}
            loading="lazy"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-1.5 text-[#9CA3AF]/70">
            <Package className="h-7 w-7 stroke-[1.5]" aria-hidden="true" />
            {resolvedCategory && (
              <span className="text-[11px] font-medium uppercase tracking-[0.06em]">
                {resolvedCategory}
              </span>
            )}
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between p-4">
        <div>
          <div className="flex items-center justify-between gap-2">
            {resolvedCategory && (
              <span className="text-[11px] font-medium uppercase tracking-[0.06em] text-[#9CA3AF]">
                {resolvedCategory}
              </span>
            )}
            {resolvedCondition && (
              <span
                className={`rounded border px-2 py-0.5 text-[11px] font-medium ${conditionClass}`}
              >
                {resolvedCondition}
              </span>
            )}
          </div>

          <h2 className="mt-2 line-clamp-2 text-sm font-semibold leading-snug text-[#F3F4F6]">
            {resolvedTitle}
          </h2>
        </div>

        <div className="mt-4 flex items-baseline justify-between border-t border-[#262630] pt-3">
          <span className="font-serif text-lg font-semibold text-[#60A5FA] tabular-nums">
            {formatPrice(resolvedPrice)}
          </span>
          {resolvedSeller && (
            <span className="text-xs text-[#9CA3AF]">by {resolvedSeller}</span>
          )}
        </div>
      </div>
    </article>
  )
}
