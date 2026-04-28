import './globals.css'
import LayoutWrapper from './components/LayoutWrapper' 

export default function RootLayout({
  children
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-br">
      <body style={{ margin: 0 }}>
        <LayoutWrapper>
          
          {children}
        </LayoutWrapper>
      </body>
    </html>
  )
}