'use client'

import Link from 'next/link'

export default function HomePage() {
  return (
    <div
      style={{
        position: 'relative',
        minHeight: '100vh',
        overflow: 'hidden'
      }}
    >
      {/* 🎬 VÍDEO DE FUNDO */}
      <video
        autoPlay
        loop
        muted
        playsInline
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          zIndex: -2
        }}
      >
        <source src="/vídeofênix.mp4" type="video/mp4" />
      </video>

      {/* 🌑 OVERLAY ESCURO (pra dar contraste) */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background:
  'linear-gradient(to bottom, rgba(0,0,0,0.3), rgba(0,0,0,0.6))',
          zIndex: -1
        }}
      />

      {/* 🧱 CONTEÚDO */}
      <div
        style={{
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          paddingTop: '10vh',
          alignItems: 'center',
          textAlign: 'center',
          color: '#fff'
        }}
      >
        {/* LOGO */}
        <img
          src="/systemlogo.png"
          alt="Logo"
          style={{
            width: 60,
            height: 60,
            marginBottom: 6
          }}
        />

        {/* TÍTULO */}
        <h1
          style={{
            fontSize: 'clamp(30px, 5vw, 52px)',
            fontWeight: 800,
            margin: 0
          }}
        >
          A Copa das Casas
        </h1>

        {/* TEXTO */}
        <p
          style={{
            fontSize: 'clamp(15px, 2vw, 18px)',
            maxWidth: 480,
            marginTop: 6,
            marginBottom: 20,
            opacity: 0.9
          }}
        >
          Acompanhe o ranking e gerencie pontos.
        </p>

        {/* BOTÃO */}
        <Link
          href="/login"
          style={{
            background: '#14532d',
            color: '#fff',
            padding: '12px 28px',
            borderRadius: 10,
            textDecoration: 'none',
            fontWeight: 600,
            fontSize: 15
          }}
        >
          Começar
        </Link>
      </div>
    </div>
  )
}