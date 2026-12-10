'use client'
import { ThemeProvider as NextThemesProvider } from 'next-themes'

// Pas d'attente du montage côté client : les pages doivent être rendues par le serveur,
// sinon les moteurs de recherche reçoivent une page vide. next-themes gère lui-même
// l'écart serveur/client (voir suppressHydrationWarning sur <html>).
export function ThemeModeProvider({ children, ...props }) {
  return (
    <NextThemesProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange {...props}>
      {children}
    </NextThemesProvider>
  )
}
