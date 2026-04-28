'use client'

import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabase'

type Casa = {
  id: string
  nome: string
}

type Aluno = {
  id: string
  nome: string
  casa_id: string
}

export default function AlunosPage() {
  const [nome, setNome] = useState('')
  const [casaId, setCasaId] = useState('')
  const [casas, setCasas] = useState<Casa[]>([])
  const [alunos, setAlunos] = useState<Aluno[]>([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    const { data: casasData } = await supabase
      .from('casas')
      .select('id, nome')

    const { data: alunosData } = await supabase
      .from('alunos')
      .select('id, nome, casa_id')

    setCasas(casasData || [])
    setAlunos(alunosData || [])
  }

  const adicionarAluno = async () => {
    if (!nome || !casaId) {
      alert('Preencha nome e casa')
      return
    }

    setLoading(true)

    const { error } = await supabase.from('alunos').insert({
      nome,
      casa_id: casaId
    })

    setLoading(false)

    if (error) {
      alert('Erro ao adicionar aluno: ' + error.message)
      return
    }

    setNome('')
    setCasaId('')

    loadData()
  }

  return (
    <div style={{ padding: 30 }}>
      <h1>👥 Alunos</h1>

      {/* ➕ FORMULÁRIO */}
      <div
        style={{
          marginBottom: 30,
          display: 'flex',
          gap: 10,
          flexWrap: 'wrap'
        }}
      >
        <input
          placeholder="Nome do aluno"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          style={{ padding: 10 }}
        />

        <select
          value={casaId}
          onChange={(e) => setCasaId(e.target.value)}
          style={{ padding: 10 }}
        >
          <option value="">Selecione a casa</option>
          {casas.map((c) => (
            <option key={c.id} value={c.id}>
              {c.nome}
            </option>
          ))}
        </select>

        <button
          onClick={adicionarAluno}
          disabled={loading}
          style={{
            padding: '10px 16px',
            background: '#14532d',
            color: '#fff',
            border: 'none',
            borderRadius: 8,
            cursor: 'pointer'
          }}
        >
          {loading ? 'Salvando...' : 'Adicionar'}
        </button>
      </div>

      {/* 📋 LISTA DE ALUNOS */}
      <h2>Lista de alunos</h2>

      {alunos.map((a) => {
        const casa = casas.find((c) => c.id === a.casa_id)

        return (
          <div
            key={a.id}
            style={{
              padding: 10,
              borderBottom: '1px solid #ddd'
            }}
          >
            {a.nome} — <strong>{casa?.nome || 'Sem casa'}</strong>
          </div>
        )
      })}
    </div>
  )
}