'use client'

import { useEffect, useState } from 'react'
import { supabase } from './supabase'
import { ADMIN_EMAILS } from './roles'

export function useRole() {
  const [role, setRole] = useState<'admin' | 'user' | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const load = async () => {
      setLoading(true)

      const { data } = await supabase.auth.getUser()
      const user = data.user

      if (!user) {
        setRole(null)
        setLoading(false)
        return
      }

      const email = user.email || ''

      setRole(
        ADMIN_EMAILS.includes(email) ? 'admin' : 'user'
      )

      setLoading(false)
    }

    load()

    // 🔥 escuta mudanças de login/logout
    const { data: listener } = supabase.auth.onAuthStateChange(() => {
      load()
    })

    return () => {
      listener.subscription.unsubscribe()
    }
  }, [])

  return { role, loading }
}