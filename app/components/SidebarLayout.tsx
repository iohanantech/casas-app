'use client'

import React from 'react'

type SidebarLayoutProps = {
  children: React.ReactNode
  onClickClose?: () => void
}

export default function SidebarLayout({
  children,
  onClickClose
}: SidebarLayoutProps) {
  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>

      {/* SIDEBAR */}
      <aside
        style={{
          width: '260px',
          background: '#111',
          color: '#fff',
          padding: '20px',
          boxSizing: 'border-box'
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <h3>Menu</h3>

          {/* botão opcional de fechar */}
          {onClickClose && (
            <button
              onClick={onClickClose}
              style={{
                background: 'transparent',
                border: 'none',
                color: '#fff',
                cursor: 'pointer',
                fontSize: '18px'
              }}
            >
              ✕
            </button>
          )}
        </div>

        {/* aqui você pode colocar o Menu dentro se quiser */}
      </aside>

      {/* CONTEÚDO */}
      <main
        style={{
          flex: 1,
          padding: '20px',
          background: '#f5f5f5'
        }}
      >
        {children}
      </main>

    </div>
  )
}