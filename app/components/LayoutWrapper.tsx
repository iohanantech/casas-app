'use client'

import { usePathname } from 'next/navigation'
import Menu from './Menu'

export default function LayoutWrapper({
  children
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()

  const isPublicPage =
    pathname === '/' ||
    pathname === '/login'

  if (isPublicPage) {
    return <>{children}</>
  }

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <aside style={{ width: 250, background: '#111', color: '#fff' }}>
        <Menu />
      </aside>

      <main style={{ flex: 1, padding: 20 }}>
        {children}
      </main>
    </div>
  )
}