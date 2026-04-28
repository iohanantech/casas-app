'use client'

import { usePathname } from 'next/navigation'
import Menu from './Menu'

export default function ConditionalMenu() {
  const pathname = usePathname()

  // 🚫 esconder também no ranking público
  const hide =
    pathname === '/' ||
    pathname === '/login'   

  if (hide) return null

  return <Menu />
}