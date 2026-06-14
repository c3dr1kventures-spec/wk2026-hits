import Link from 'next/link'

const footerLinks = [
  { href: '/over-ons', label: 'Over Ons' },
  { href: '/ranking-uitleg', label: 'Ranking Uitleg' },
  { href: '/privacy', label: 'Privacy' },
  { href: '/voorwaarden', label: 'Voorwaarden' },
  { href: '/contact', label: 'Contact' },
]

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-slate-900 text-slate-400 mt-16 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Top section */}
        <div className="flex flex-col md:flex-row justify-between gap-8 mb-8">
          {/* Brand */}
          <div className="flex-shrink-0">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-2xl" aria-hidden="true">⚽</span>
              <span className="text-lg font-bold text-white">
                WK 2026 <span className="text-orange-400">Hits</span>
              </span>
            </div>
            <p className="text-sm max-w-xs leading-relaxed">
              De Nederlandse ranglijst voor WK 2026 liedjes. Stem, ontdek en deel de beste WK-anthems.
            </p>
          </div>

          {/* Navigation links */}
          <nav aria-label="Footer navigatie">
            <h3 className="text-white font-semibold mb-3 text-sm uppercase tracking-wider">
              Links
            </h3>
            <ul className="flex flex-col gap-2">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm hover:text-orange-400 transition-colors duration-150"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Categories */}
          <nav aria-label="Categorie navigatie">
            <h3 className="text-white font-semibold mb-3 text-sm uppercase tracking-wider">
              Categorieën
            </h3>
            <ul className="flex flex-col gap-2">
              <li>
                <Link href="/" className="text-sm hover:text-orange-400 transition-colors duration-150">
                  Ranglijst
                </Link>
              </li>
              <li>
                <Link href="/ai-hits" className="text-sm hover:text-orange-400 transition-colors duration-150">
                  AI Hits
                </Link>
              </li>
              <li>
                <Link href="/supporters" className="text-sm hover:text-orange-400 transition-colors duration-150">
                  Supporters
                </Link>
              </li>
              <li>
                <Link href="/trending" className="text-sm hover:text-orange-400 transition-colors duration-150">
                  Trending
                </Link>
              </li>
              <li>
                <Link href="/aanmelden" className="text-sm hover:text-orange-400 transition-colors duration-150">
                  Nummer Aanmelden
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-800 pt-6">
          {/* Disclaimer */}
          <div className="bg-slate-800 rounded-lg p-4 mb-6 text-xs leading-relaxed">
            <span className="font-semibold text-yellow-400">Demo data disclaimer: </span>
            Alle nummers, artiesten, statistieken en rankinginformatie op deze website zijn
            volledig fictief en uitsluitend bedoeld voor demonstratiedoeleinden.
            Gelijkenis met bestaande artiesten of nummers berust op toeval.
          </div>

          {/* Copyright */}
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-xs">
            <p>
              &copy; {currentYear} WK 2026 Hits. Alle rechten voorbehouden.
            </p>
            <p className="text-slate-600">
              Gemaakt met <span className="text-orange-400">❤️</span> voor Oranje
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
