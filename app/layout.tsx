import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import Navigation from './components/Navigation'
import Footer from './components/Footer'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Nos Délices Camerounais - Pâtisserie Artisanale',
  description: 'Découvrez nos délicieuses crêpes et gâteaux camerounais faits maison avec les meilleurs ingrédients du Cameroun.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <body className={`${inter.className} bg-gradient-to-b from-yellow-50 to-orange-50`}>
        <Navigation />
        {children}
        <Footer />
      </body>
    </html>
  )
}