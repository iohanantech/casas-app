'use client'

import { useEffect, useRef, useState } from 'react'
import { supabase } from '../../lib/supabase'

type Aluno = {
  id: string
  nome: string
  casa_id: string
}

type CasaRanking = {
  id: string
  nome: string
  cor: string | null
  pontos: number
}

export default function PainelPage() {
  const [alunos, setAlunos] = useState<Aluno[]>([])
  const [ranking, setRanking] = useState<CasaRanking[]>([])
  const [selectedAluno, setSelectedAluno] = useState('')
  const [pontos, setPontos] = useState(1)
  const [justificativa, setJustificativa] = useState('')
  const [loading, setLoading] = useState(true)

  const mounted = useRef(false)

  useEffect(() => {
    const load = async () => {
      if (mounted.current) return
      mounted.current = true

      setLoading(true)

      const { data: alunosData } = await supabase
        .from('alunos')
        .select('id, nome, casa_id')

      const { data: pontosData } = await supabase
        .from('pontos_log')
        .select('aluno_id, pontos')

      const { data: casasData } = await supabase
        .from('casas')
        .select('id, nome, cor')

      if (!alunosData || !pontosData || !casasData) {
        setLoading(false)
        return
      }

      setAlunos(alunosData)

      // 🧠 ranking base
      const map: Record<string, CasaRanking> = {}

      casasData.forEach((c) => {
        map[c.id] = {
          id: c.id,
          nome: c.nome,
          cor: c.cor,
          pontos: 0
        }
      })

      // 🧠 aluno → casa
      const alunoCasa = new Map<string, string>()

      alunosData.forEach((a) => {
        alunoCasa.set(a.id, a.casa_id)
      })

      // 🧠 soma sem duplicação
      pontosData.forEach((p) => {
        const casaId = alunoCasa.get(p.aluno_id)
        if (!casaId) return

        if (map[casaId]) {
          map[casaId].pontos += Number(p.pontos || 0)
        }
      })

      setRanking(Object.values(map))
      setLoading(false)
    }

    load()
  }, [])

  const darPonto = async () => {
    if (!selectedAluno) return

    await supabase.from('pontos_log').insert({
      aluno_id: selectedAluno,
      pontos,
      justificativa
    })

    window.location.reload()
  }

  return (
    <div style={{ padding: 30 }}>
      <h1 style={{ marginBottom: 20 }}>📊 Painel</h1>

      {/* ➕ DAR PONTOS */}
      <div style={{ marginBottom: 30 }}>
        <h2>➕ Dar pontos</h2>

        <select
          value={selectedAluno}
          onChange={(e) => setSelectedAluno(e.target.value)}
          style={{ marginRight: 10 }}
        >
          <option value="">Selecione aluno</option>
          {alunos.map((a) => (
            <option key={a.id} value={a.id}>
              {a.nome}
            </option>
          ))}
        </select>

        <input
          type="number"
          value={pontos}
          onChange={(e) => setPontos(Number(e.target.value))}
          style={{ width: 60, marginRight: 10 }}
        />

        <input
          placeholder="Justificativa"
          value={justificativa}
          onChange={(e) => setJustificativa(e.target.value)}
          style={{ marginRight: 10 }}
        />

        <button onClick={darPonto}>
          Confirmar
        </button>
      </div>

      {/* 🏆 RANKING */}
      <h2>Ranking das Casas</h2>

      {loading && <p>Carregando...</p>}

      {!loading &&
        ranking
          .sort((a, b) => b.pontos - a.pontos)
          .map((c, i) => (
            <div
              key={c.id}
              style={{
                background: c.cor || '#333',
                color: '#fff',
                padding: 15,
                marginBottom: 10,
                borderRadius: 10
              }}
            >
              #{i + 1} {c.nome} — {c.pontos} pts
            </div>
          ))}
    </div>
  )
}