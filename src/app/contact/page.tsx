import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Neem contact op met WK 2026 Hits. Vragen over aanmeldingen, de ranglijst of samenwerking.',
}

export default function ContactPage() {
  return (
    <div className="bg-slate-900 min-h-screen text-slate-100">
      <div className="bg-blue-900 py-10 px-4">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl font-bold text-white mb-2">Contact</h1>
          <p className="text-blue-200">We horen graag van je!</p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {/* E-mail */}
          <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
            <div className="text-3xl mb-4" aria-hidden="true">📧</div>
            <h2 className="text-lg font-bold text-white mb-2">E-mail</h2>
            <p className="text-slate-400 text-sm mb-4">
              Voor alle vragen en opmerkingen. We reageren doorgaans binnen 48 uur.
            </p>
            <a
              href="mailto:info@wk2026hits.nl"
              className="text-orange-400 hover:text-orange-300 font-medium transition-colors"
            >
              info@wk2026hits.nl
            </a>
          </div>

          {/* Aanmeldingen */}
          <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
            <div className="text-3xl mb-4" aria-hidden="true">🎵</div>
            <h2 className="text-lg font-bold text-white mb-2">Nummer aanmelden</h2>
            <p className="text-slate-400 text-sm mb-4">
              Heb je een WK 2026-nummer gemaakt? Gebruik ons aanmeldformulier.
            </p>
            <Link
              href="/aanmelden"
              className="text-orange-400 hover:text-orange-300 font-medium transition-colors"
            >
              Naar aanmeldformulier →
            </Link>
          </div>

          {/* Pers */}
          <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
            <div className="text-3xl mb-4" aria-hidden="true">📰</div>
            <h2 className="text-lg font-bold text-white mb-2">Pers & Media</h2>
            <p className="text-slate-400 text-sm mb-4">
              Persvragen, interviews of media-aanvragen? We staan open voor contact.
            </p>
            <a
              href="mailto:pers@wk2026hits.nl"
              className="text-orange-400 hover:text-orange-300 font-medium transition-colors"
            >
              pers@wk2026hits.nl
            </a>
          </div>

          {/* Samenwerking */}
          <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
            <div className="text-3xl mb-4" aria-hidden="true">🤝</div>
            <h2 className="text-lg font-bold text-white mb-2">Samenwerking</h2>
            <p className="text-slate-400 text-sm mb-4">
              Geïnteresseerd in een samenwerking? We zijn altijd benieuwd naar creatieve
              partnerships.
            </p>
            <a
              href="mailto:partners@wk2026hits.nl"
              className="text-orange-400 hover:text-orange-300 font-medium transition-colors"
            >
              partners@wk2026hits.nl
            </a>
          </div>
        </div>

        {/* FAQ links */}
        <div className="bg-blue-900/30 border border-blue-800/50 rounded-xl p-6 mb-8">
          <h2 className="text-lg font-bold text-white mb-4">Veelgestelde vragen</h2>
          <p className="text-slate-400 text-sm mb-4">
            Mogelijk staat het antwoord al op een van onze informatiepagina&apos;s:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Link
              href="/ranking-uitleg"
              className="text-orange-400 hover:text-orange-300 text-sm transition-colors flex items-center gap-2"
            >
              <span aria-hidden="true">→</span> Hoe werkt de ranking?
            </Link>
            <Link
              href="/over"
              className="text-orange-400 hover:text-orange-300 text-sm transition-colors flex items-center gap-2"
            >
              <span aria-hidden="true">→</span> Over WK 2026 Hits
            </Link>
            <Link
              href="/privacy"
              className="text-orange-400 hover:text-orange-300 text-sm transition-colors flex items-center gap-2"
            >
              <span aria-hidden="true">→</span> Privacybeleid
            </Link>
            <Link
              href="/voorwaarden"
              className="text-orange-400 hover:text-orange-300 text-sm transition-colors flex items-center gap-2"
            >
              <span aria-hidden="true">→</span> Gebruiksvoorwaarden
            </Link>
          </div>
        </div>

        {/* Response time note */}
        <div className="text-center text-slate-500 text-sm">
          <p>
            We streven ernaar binnen 48 uur te reageren op e-mails.
            Tijdens drukke periodes (rond WK-wedstrijden) kan dit iets langer duren.
          </p>
        </div>
      </div>
    </div>
  )
}
