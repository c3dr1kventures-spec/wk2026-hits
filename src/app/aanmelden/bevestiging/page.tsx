import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Aanmelding Ontvangen',
  description: 'Bedankt voor je aanmelding bij WK 2026 Hits. We bekijken je nummer zo snel mogelijk.',
}

export default function BevestigingPage() {
  return (
    <div className="bg-slate-900 min-h-screen flex items-center justify-center px-4 py-20">
      <div className="max-w-2xl mx-auto text-center">
        {/* Success icon */}
        <div className="w-24 h-24 bg-green-500/20 border-2 border-green-500 rounded-full flex items-center justify-center mx-auto mb-8">
          <span className="text-4xl" aria-hidden="true">✓</span>
        </div>

        <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
          Aanmelding Ontvangen!
        </h1>
        <p className="text-xl text-slate-300 mb-8 leading-relaxed">
          Bedankt voor het aanmelden van jouw WK 2026-nummer. We hebben je aanmelding in goede
          orde ontvangen.
        </p>

        {/* Next steps */}
        <div className="bg-slate-800 rounded-2xl p-8 text-left mb-8 border border-slate-700">
          <h2 className="text-lg font-bold text-white mb-5">Wat gebeurt er nu?</h2>
          <ol className="space-y-5">
            <li className="flex items-start gap-4">
              <div className="w-8 h-8 bg-orange-500 text-white rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0 mt-0.5">
                1
              </div>
              <div>
                <div className="font-semibold text-white mb-1">Beoordeling door ons team</div>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Binnen 48 uur bekijken we jouw aanmelding. We controleren of het nummer aan
                  de richtlijnen voldoet en of de opgegeven informatie klopt.
                </p>
              </div>
            </li>
            <li className="flex items-start gap-4">
              <div className="w-8 h-8 bg-orange-500 text-white rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0 mt-0.5">
                2
              </div>
              <div>
                <div className="font-semibold text-white mb-1">E-mailbevestiging</div>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Zodra je nummer is goedgekeurd of afgewezen, ontvang je een e-mail. Bij
                  goedkeuring is je nummer direct zichtbaar in de ranglijst.
                </p>
              </div>
            </li>
            <li className="flex items-start gap-4">
              <div className="w-8 h-8 bg-orange-500 text-white rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0 mt-0.5">
                3
              </div>
              <div>
                <div className="font-semibold text-white mb-1">Live in de ranglijst</div>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Je nummer wordt opgenomen in de WK 2026 Hitlijst en we beginnen automatisch
                  met het bijhouden van je YouTube-statistieken. De ranking wordt meerdere keren
                  per dag bijgewerkt.
                </p>
              </div>
            </li>
          </ol>
        </div>

        {/* Tip block */}
        <div className="bg-blue-900/30 border border-blue-800/50 rounded-xl p-5 mb-8 text-left">
          <h3 className="font-bold text-blue-300 mb-2">💡 Tip: Vergroot je kansen!</h3>
          <p className="text-slate-400 text-sm leading-relaxed">
            Deel je YouTube-video op sociale media en vraag vrienden en fans om te kijken,
            liken en te reageren. Hoe hoger de engagement, hoe beter je score in onze ranglijst!
          </p>
        </div>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/ranking"
            className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-8 rounded-full transition-colors"
          >
            Bekijk de Ranglijst
          </Link>
          <Link
            href="/aanmelden"
            className="border-2 border-slate-600 text-slate-300 hover:border-slate-500 hover:text-white font-bold py-3 px-8 rounded-full transition-colors"
          >
            Nog een nummer aanmelden
          </Link>
        </div>

        <p className="text-slate-500 text-sm mt-8">
          Vragen? Stuur een e-mail naar{' '}
          <a href="mailto:info@wk2026hits.nl" className="text-orange-400 hover:underline">
            info@wk2026hits.nl
          </a>
        </p>
      </div>
    </div>
  )
}
