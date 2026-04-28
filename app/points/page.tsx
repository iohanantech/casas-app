'use client'

import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabase'

type Ponto = {
  id: string
  pontos: number
  justificativa: string
  created_at: string
  alunos:
    | { nome: string }
    | { nome: string }[]
    | null
}

export default function PointsPage() {
  const [loading, setLoading] = useState(true)
  const [pontos, setPontos] = useState<Ponto[]>([])

  const carregarPontos = async () => {
    const { data, error } = await supabase
      .from('pontos_log')
      .select(`
        id,
        pontos,
        justificativa,
        created_at,
        alunos!pontos_log_aluno_id_fkey (
          nome
        )
      `)
      .order('created_at', { ascending: false })

    if (error) {
      console.error('Erro ao buscar pontos:', error.message)
      setLoading(false)
      return
    }

    setPontos((data as Ponto[]) || [])
    setLoading(false)
  }

  useEffect(() => {
    const carregar = async () => {
      const { data } = await supabase.auth.getSession()

      if (!data.session) {
        window.location.replace('/')
        return
      }

      await carregarPontos()
    }

    carregar()
  }, [])

  const deletarPonto = async (id: string) => {
    const { error } = await supabase
      .from('pontos_log')
      .delete()
      .eq('id', id)

    if (error) {
      alert('Erro ao deletar')
      return
    }

    carregarPontos()
  }

  if (loading) {
    return <p>Carregando...</p>
  }

  return (
    <div>
      <h1>Histórico de Pontos</h1>

      {pontos.length === 0 && (
        <p>Nenhum ponto registrado.</p>
      )}

      {pontos.map((ponto) => {
        const nomeAluno = Array.isArray(ponto.alunos)
          ? ponto.alunos[0]?.nome
          : ponto.alunos?.nome

        return (
          <div
            key={ponto.id}
            style={{
              border: '1px solid #ccc',
              padding: '12px',
              marginBottom: '12px',
              borderRadius: '8px'
            }}
          >
            <strong>
              {nomeAluno || 'Aluno não encontrado'}
            </strong>{' '}
            recebeu <strong>{ponto.pontos}</strong> pontos

            <p>{ponto.justificativa}</p>

            <small>
              {new Date(ponto.created_at).toLocaleString()}
            </small>

            <br /><br />

            <button
              onClick={() => deletarPonto(ponto.id)}
              style={{
                backgroundColor: '#e11d48',
                color: '#fff',
                border: 'none',
                padding: '6px 10px',
                borderRadius: '6px',
                cursor: 'pointer'
              }}
            >
              Deletar
            </button>
          </div>
        )
      })}
    </div>
  )
}