import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Airvana Tags',
  description: 'Drive in your own atmosphere.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}