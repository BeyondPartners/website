'use client'
import { ThemeProvider as NextThemesProvider } from 'next-themes'

// Pas d'attente du montage côté client : les pages doivent être rendues par le serveur,
// sinon les moteurs de recherche reçoivent une page vide. next-themes gère lui-même
// l'écart serveur/client (voir suppressHydrationWarning sur <html>).
export function ThemeModeProvider({ children, ...props }) {
  return (
    // Le site n'est conçu qu'en clair : on ignore le mode sombre du téléphone ou de l'ordinateur,
    // sinon la classe `dark` rend le logo, les icônes et la bannière cookies illisibles.
    <NextThemesProvider attribute="class" forcedTheme="light" enableSystem={false} disableTransitionOnChange {...props}>
      {children}
    </NextThemesProvider>
  )
}
