const STYLES = {
  buyer: 'border-[#3B82F6]/25 bg-[#3B82F6]/10 text-[#60A5FA]',
  seller: 'border-[#6EE7B7]/25 bg-[#6EE7B7]/10 text-[#6EE7B7]',
}

export default function RoleBadge({ role = 'buyer' }) {
  const key = role.toLowerCase() === 'seller' ? 'seller' : 'buyer'

  return (
    <span className={`rounded border px-2 py-0.5 text-[11px] font-medium capitalize ${STYLES[key]}`}>
      {key}
    </span>
  )
}