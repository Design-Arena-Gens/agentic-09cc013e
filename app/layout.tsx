import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Short Video Creator Guide',
  description: 'Learn how to create engaging short videos',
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
