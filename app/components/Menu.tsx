'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabase'

export default function Menu() {
  const pathname = usePathname()
  const router = useRouter()

  const [user, setUser] = useState<any>(null)
  const [isAdmin, setIsAdmin] = useState(false)

  useEffect(() => {
    const load = async () => {
      const { data } = await supabase.auth.getUser()
      const u = data.user

      if (!u) {
        setUser(null)
        setIsAdmin(false)
        return
      }

      setUser(u)

      // 👑 coloque seu email aqui
      const admins = ['iohanan.carvalho@bosquemananciais.org.br']
      setIsAdmin(admins.includes(u.email))
    }

    load()
  }, [])

  const logout = async () => {
    await supabase.auth.signOut()
    router.push('/login')
  }

  const Item = ({ href, label }: { href: string; label: string }) => {
    const active = pathname === href

    return (
      <Link
        href={href}
        style={{
          padding: '10px 12px',
          borderRadius: 8,
          textDecoration: 'none',
          color: active ? '#fff' : '#cbd5e1',
          background: active ? 'rgba(34,197,94,0.25)' : 'transparent',
          display: 'block'
        }}
      >
        {label}
      </Link>
    )
  }

  // 🚫 sem login → sem menu
  if (!user) return null

  return (
    <aside
      style={{
        position: 'fixed',
        left: 0,
        top: 0,
        height: '100vh',
        width: 220,
        background: '#0b0f0c',
        padding: 16,
        display: 'flex',
        flexDirection: 'column',
        gap: 8,
        borderRight: '1px solid rgba(255,255,255,0.08)'
      }}
    >
      {/* 🔥 LOGO + TÍTULO */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 6,
          marginBottom: 16
        }}
      >
        <img
          src="/systemlogo.png"
          alt="Logo"
          style={{
            width: 28,
            height: 28,
            objectFit: 'contain'
          }}
        />

        <span
          style={{
            fontSize: 18,
            fontWeight: 800,
            color: '#22c55e',
            lineHeight: 1
          }}
        >
          Casas
        </span>
      </div>

      {/* 👤 TODOS */}
      <Item href="/painel" label="📊 Painel" />

      {/* 👑 ADMIN */}
      {isAdmin && (
        <>
          <Item href="/alunos" label="👥 Alunos" />
          <Item href="/pontos" label="📜 Histórico" />
        </>
      )}

      {/* 🚪 LOGOUT */}
      <button
        onClick={logout}
        style={{
          marginTop: 'auto',
          background: '#dc2626',
          color: '#fff',
          border: 'none',
          padding: '10px',
          borderRadius: 8,
          cursor: 'pointer',
          fontWeight: 600
        }}
      >
        Sair
      </button>
    </aside>
  )
}