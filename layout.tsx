import './globals.css'
import { Toaster } from 'sonner'

export const metadata = { title: 'Tokyo AI', description: 'Public — Text to Video/Image/Speech with SFX & Voice' }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}<Toaster richColors position="top-center" /></body>
    </html>
  )
}
