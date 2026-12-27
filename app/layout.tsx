import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Hiba Nahri - Portfolio',
  description: 'Professional portfolio showcasing projects, skills, and experience',
  keywords: 'portfolio, developer, engineer, projects',
  authors: [{ name: 'Hiba Nahri' }],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white transition-colors duration-300">
        {children}
      </body>
    </html>
  )
}
