'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '../../lib/supabase'

export default function AdicionarAlunoPage() {
  const router = useRouter()

  const [nome, setNome] = useState('')
  const [casaId, setCasaId] = useState('')
  const [casas, setCasas] = useState<any[]>([])
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null)
  const [mensagem, setMensagem] = useState('')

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

      if (userId !== ADMIN_ID) {
        router.push('/dashboard')
        return
      }

      setIsAdmin(true)
    }

    init()
  }, [router])

  // 📥 casas
  useEffect(() => {
    fetchCasas()
  }, [])

  const fetchCasas = async () => {
    const { data: casasData, error } = await supabase
  .from('casas')
  .select('*')

console.log('ERRO:', error)
console.log('CASAS:', casasData)
  
  }

  // ➕ criar aluno
  const addAluno = async () => {
    if (!nome.trim() || !casaId) {
      alert('Preencha nome e selecione uma casa')
      return
    }

    const { error } = await supabase.from('alunos').insert([
      {
        nome: nome.trim(),
        pontos: 0,
        casa_id: casaId
      }
    ])

    if (error) {
      alert(error.message)
      return
    }

    setNome('')
    setCasaId('')

    setMensagem('✅ Aluno adicionado com sucesso!')

    setTimeout(() => {
      setMensagem('')
    }, 2500)
  }

  if (isAdmin === null) {
    return (
      <div style={{ padding: 20 }}>
        <p>Carregando...</p>
      </div>
    )
  }

  return (
    <div style={{ padding: 20 }}>

      <h1>👑 Adicionar Aluno</h1>

      <button onClick={() => router.push('/painel')}>
        ⬅ Voltar
      </button>

      <hr />

      {/* 🎉 mensagem */}
      {mensagem && (
        <div
          style={{
            backgroundColor: '#e6ffed',
            color: '#1a7f37',
            padding: 10,
            marginBottom: 15,
            borderRadius: 6,
            border: '1px solid #b7eb8f'
          }}
        >
          {mensagem}
        </div>
      )}

      {/* 🧾 FORMULÁRIO */}
      <div style={{ maxWidth: 400 }}>

        <input
          placeholder="Nome do aluno"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          style={{
            width: '100%',
            padding: 10,
            marginBottom: 10,
            border: '1px solid #ccc'
          }}
        />

        <select
          value={casaId}
          onChange={(e) => setCasaId(e.target.value)}
          style={{
            width: '100%',
            padding: 10,
            marginBottom: 10
          }}
        >
          <option value="">Selecione uma casa</option>

          {casas.map(casa => (
            <option key={casa.id} value={casa.id}>
              {casa.nome}
            </option>
          ))}
        </select>

        <button onClick={addAluno}>
          ➕ Adicionar aluno
        </button>

      </div>

    </div>
  ) 
}