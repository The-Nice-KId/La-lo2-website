import './globals.css'
import { ThemeProvider } from '@/components/ThemeProvider'

export const metadata = {
  title: 'محمد ولاء | متخصص السوشيال ميديا',
  description: 'انمو أسرع. وصّل أبعد. حوّل أكثر.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className="text-slate-900 dark:text-zinc-50 transition-colors duration-300 antialiased"
      >
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
