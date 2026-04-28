'use client'

import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabase'

type Log = {
  id: string
  aluno_id: string
  pontos: number
  justificativa: string
  created_at: string
}

type Aluno = {
  id: string
  nome: string
}

export default function PontosPage() {
  const [logs, setLogs] = useState<Log[]>([])
  const [alunos, setAlunos] = useState<Aluno[]>([])

  useEffect(() => {
    load()
  }, [])

  const load = async () => {
    const { data: logsData } = await supabase
      .from('pontos_log')
      .select('*')
      .order('id', { ascending: false })

    const { data: alunosData } = await supabase
      .from('alunos')
      .select('id, nome')

    setLogs(logsData || [])
    setAlunos(alunosData || [])
  }

  const deletar = async (id: string) => {
    await supabase
      .from('pontos_log')
      .delete()
      .eq('id', id)

    load()
  }

  const getAlunoNome = (id: string) => {
    return alunos.find((a) => a.id === id)?.nome || 'Desconhecido'
  }

  return (
    <div style={{ padding: 30 }}>
      <h1>📜 Histórico de Pontos</h1>

      {logs.map((l) => (
        <div
          key={l.id}
          style={{
            padding: 12,
            borderBottom: '1px solid #ddd',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}
        >
          <div>
            <div>
              🧑 <strong>{getAlunoNome(l.aluno_id)}</strong>
            </div>

            <div>⭐ {l.pontos} pontos</div>

            <div style={{ fontSize: 12, opacity: 0.7 }}>
              📝 {l.justificativa}
            </div>
          </div>

          <button
            onClick={() => deletar(l.id)}
            style={{
              background: '#dc2626',
              color: '#fff',
              border: 'none',
              padding: '6px 10px',
              borderRadius: 6,
              cursor: 'pointer'
            }}
          >
            Deletar
          </button>
        </div>
      ))}
    </div>
  )
}