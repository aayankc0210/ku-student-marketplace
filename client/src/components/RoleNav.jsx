import { Link } from 'react-router-dom'
import { LayoutDashboard, ShoppingCart } from 'lucide-react'
import RoleBadge from './RoleBadge'

export default function RoleNav() {
  // temporary until login is ready
  const role = localStorage.getItem('role') === 'seller' ? 'seller' : 'buyer'
  const Icon = role === 'seller' ? LayoutDashboard : ShoppingCart

  return (
    <>
      <RoleBadge role={role} />
      <Link
        to={role === 'seller' ? '/seller' : '/cart'}
        className="inline-flex h-9 items-center gap-1.5 rounded-md border border-[#262630] bg-[#16161D] px-3 text-sm font-medium text-[#F3F4F6] hover:border-[#363644]"
      >
        <Icon className="h-4 w-4 text-[#60A5FA]" aria-hidden="true" />
        {role === 'seller' ? 'Dashboard' : 'Cart'}
      </Link>
    </>
  )
}