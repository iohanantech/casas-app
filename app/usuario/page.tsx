'use client'

import { useEffect } from 'react'
import { supabase } from '../../lib/supabase'
import { useRole } from '../../lib/useRoles'

export default function UsuarioPage() {
  const { role, loading } = useRole()

  useEffect(() => {
    const check = async () => {
      const { data } = await supabase.auth.getSession()

      if (!data.session) {
        window.location.replace('/')
      }
    }

    check()
  }, [])

  if (loading) return <p>Carregando...</p>

  return (
    <div>
      <h1>👤 Página do Usuário</h1>

      <p>Seu acesso: {role}</p>

      {/* conteúdo normal aqui */}
    </div>
  )
}