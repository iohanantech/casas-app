'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '../../lib/supabase'


export default function HistoricoPage() {
  const router = useRouter()

  const [logs, setLogs] = useState<any[]>([])
  const [alunos, setAlunos] = useState<any[]>([])
  const [busca, setBusca] = useState('')
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null)

  const ADMIN_ID = 'fc451ba4-7dfc-4c59-9c0f-db45baeeee1a'

  // 🔒 login + admin
  useEffect(() => {
    const init = async () => {
      const { data: sessionData } = await supabase.auth.getSession()

      if (!sessionData.session) {
        router.push('/')
        return
      }

      const { data: userData } = await supabase.auth.getUser()
      const userId = userData.user?.id

      setIsAdmin(userId === ADMIN_ID)
    }

    init()
  }, [router])

  // 📥 dados
  useEffect(() => {
    fetchLogs()
    fetchAlunos()
  }, [])

  const fetchLogs = async () => {
    const { data, error } = await supabase
      .from('pontos_log')
      .select(`
        id,
        justificativa,
        created_at,
        aluno_id,
        user_id
      `)
      .order('created_at', { ascending: false })

    if (error) {
      console.error(error.message)
      return
    }

    if (data) setLogs(data)
  }

  const fetchAlunos = async () => {
    const { data, error } = await supabase
      .from('alunos')
      .select('id, nome')

    if (error) {
      console.error(error.message)
      return
    }

    if (data) setAlunos(data)
  }

  // 🔗 merge manual
  const logsComNome = logs.map(log => {
    const aluno = alunos.find(a => a.id === log.aluno_id)

    return {
      ...log,
      nomeAluno: aluno?.nome || 'Aluno removido',
      nomeUsuario:
        log.user_id === ADMIN_ID ? 'Admin' : 'Professor'
    }
  })

  // 🔎 filtro
  const logsFiltrados = logsComNome.filter(log => {
    const texto = busca.toLowerCase()

    const alunoMatch = log.nomeAluno.toLowerCase().includes(texto)

    const justificativaMatch =
      log.justificativa?.toLowerCase().includes(texto)

    return alunoMatch || justificativaMatch
  })

  // 🗑️ deletar ponto
  const deletarPonto = async (id: string) => {
    const confirm = window.confirm('Tem certeza que deseja deletar este ponto?')

    if (!confirm) return

    const { error } = await supabase.rpc('remover_ponto', {
      log_id: id
    })

    if (error) {
      alert(error.message)
      return
    }

    fetchLogs()
  }

  if (isAdmin === null) {
    return (
      <div style={{ padding: 20 }}>
        <p>Carregando...</p>
      </div>
    )
  }
return (
  <div
    style={{
      padding: 20,
      display: 'flex',
      justifyContent: 'center'
    }}
  >
    <div style={{ width: '100%', maxWidth: 700 }}>

      <h1 style={{ textAlign: 'center' }}>
        📜 Histórico de Pontos
      </h1>

      <div style={{ textAlign: 'center' }}>
        <button onClick={() => router.push('/painel')}>
          ⬅ Voltar
        </button>
      </div>

      <hr />

      {/* 🔎 BUSCA */}
      <input
        placeholder="Buscar aluno ou justificativa"
        value={busca}
        onChange={(e) => setBusca(e.target.value)}
        style={{
          padding: 12,
          width: '100%',
          border: '1px solid #ccc',
          borderRadius: 8,
          marginBottom: 20
        }}
      />

      {/* 📜 LISTA */}
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {logsFiltrados.map(log => (
          <li
            key={log.id}
            style={{
              marginBottom: 12,
              padding: 14,
              border: '1px solid #ddd',
              borderRadius: 10,
              backgroundColor: '#fff',
              boxShadow: '0 1px 4px rgba(0,0,0,0.05)'
            }}
          >
            <div style={{ fontSize: 16 }}>
              <strong>{log.nomeAluno}</strong>
            </div>

            <div style={{ marginTop: 4 }}>
              {log.justificativa}
            </div>

            <div
              style={{
                marginTop: 6,
                fontSize: 12,
                color: 'gray'
              }}
            >
              {new Date(log.created_at).toLocaleString('pt-BR')}
            </div>

            <div style={{ fontSize: 12, marginTop: 4 }}>
              👤 {log.nomeUsuario}
            </div>

            {/* 🗑️ botão admin */}
            {isAdmin && (
              <div style={{ marginTop: 10 }}>
                <button
                  onClick={() => deletarPonto(log.id)}
                  style={{
                    backgroundColor: '#ff4d4f',
                    color: 'white',
                    border: 'none',
                    padding: '8px 12px',
                    borderRadius: 8,
                    width: '100%'
                  }}
                >
                  🗑️ Deletar ponto
                </button>
              </div>
            )}
          </li>
        ))}
      </ul>

    </div>
  </div>
) 
useEffect(() => {
  const checkAuth = async () => {
    const { data } = await supabase.auth.getSession()

    if (!data.session) {
      router.push('/')
    }
  }

  checkAuth()
}, [router])}