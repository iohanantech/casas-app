'use client'

import { useState } from 'react'
import { supabase } from '../../lib/supabase'
import { useRouter } from 'next/navigation'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [mode, setMode] = useState<'login' | 'register'>('login')

  const router = useRouter()

  // 🔐 login
  const login = async () => {
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password
    })

    if (error) {
      alert(error.message)
      return
    }

    router.push('/painel')
  }

  // 🆕 criar conta
  const register = async () => {
    const { error } = await supabase.auth.signUp({
      email,
      password
    })

    if (error) {
      alert(error.message)
      return
    }

    alert('Conta criada! Agora faça login.')
    setMode('login')
  }

  const submit = () => {
    if (mode === 'login') login()
    else register()
  }

  return (
    <div style={styles.page}>

      <h1>🔐 Sistema de Casas</h1>

      <h2>
        {mode === 'login' ? 'Entrar' : 'Criar conta'}
      </h2>

      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        style={styles.input}
      />

      <input
        type="password"
        placeholder="Senha"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        style={styles.input}
      />

      <button onClick={submit} style={styles.button}>
        {mode === 'login' ? 'Entrar' : 'Criar conta'}
      </button>

      {/* 🔁 alternar */}
      <p style={{ marginTop: 15 }}>
        {mode === 'login' ? (
          <>
            Não tem conta?{' '}
            <span onClick={() => setMode('register')} style={styles.link}>
              Criar agora
            </span>
          </>
        ) : (
          <>
            Já tem conta?{' '}
            <span onClick={() => setMode('login')} style={styles.link}>
              Fazer login
            </span>
          </>
        )}
      </p>

    </div>
  )
}

const styles: any = {
  page: {
    maxWidth: 400,
    margin: '0 auto',
    padding: 40,
    fontFamily: 'Arial',
    textAlign: 'center'
  },

  input: {
    display: 'block',
    width: '100%',
    marginBottom: 10,
    padding: 10,
    borderRadius: 6,
    border: '1px solid #ddd'
  },

  button: {
    width: '100%',
    padding: 10,
    background: '#111',
    color: '#fff',
    border: 'none',
    borderRadius: 6
  },

  link: {
    color: '#2563eb',
    cursor: 'pointer',
    fontWeight: 'bold'
  }
}