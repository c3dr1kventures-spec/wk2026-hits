import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Over WK 2026 Hits',
  description:
    'Lees meer over WK 2026 Hits — de centrale Nederlandse hitlijst voor WK 2026-muziek, inclusief AI-gegenereerde nummers.',
}

export default function OverPage() {
  return (
    <div className="bg-slate-900 min-h-screen text-slate-100">
      {/* Header */}
      <div className="bg-blue-900 py-12 px-4">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">
            Over WK 2026 Hits
          </h1>
          <p className="text-blue-200 text-lg">
            De missie achter de centrale Nederlandse WK 2026-hitlijst
          </p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-12 space-y-12">
        {/* Missie */}
        <section>
          <h2 className="text-2xl font-bold text-white mb-4">Onze missie</h2>
          <div className="space-y-4 text-slate-300 leading-relaxed">
            <p>
              WK 2026 Hits is opgericht met één doel: de beste centrale plek zijn voor alle
              Nederlandse WK 2026-muziek. Het Wereldkampioenschap voetbal 2026 wordt gehouden
              in Noord-Amerika (VS, Canada en Mexico) en Nederland doet er uiteraard aan mee.
            </p>
            <p>
              Rondom elk WK verschijnen tientallen — soms honderden — WK-liedjes. Van officiële
              anthems van grote platenmaatschappijen tot homemade supportershymnes van fanclubs.
              Maar er was nooit één centrale plek waar je ze allemaal kon ontdekken, vergelijken
              en volgen. Dat is precies wat WK 2026 Hits doet.
            </p>
          </div>
        </section>

        {/* AI focus */}
        <section className="bg-purple-900/30 border border-purple-800/50 rounded-2xl p-8">
          <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
            <span className="text-purple-400" aria-hidden="true">🤖</span>
            Bijzondere focus: AI-muziek
          </h2>
          <div className="space-y-4 text-slate-300 leading-relaxed">
            <p>
              WK 2026 valt samen met een revolutie in de muziekindustrie: AI-gegenereerde
              muziek is in 2026 niet meer de uitzondering maar een serieuze categorie. Tools
              zoals Suno, Udio en ElevenLabs maken het mogelijk om in minuten een volwaardige
              WK-hit te produceren.
            </p>
            <p>
              Wij omarmen deze ontwikkeling en zijn er tegelijkertijd transparant over. Ieder
              nummer op onze site heeft een duidelijke AI-status: volledig AI, AI-ondersteund
              of geen AI. We tonen ook welke specifieke tools zijn gebruikt. Zo kan iedereen
              zelf oordelen.
            </p>
            <p>
              We geloven dat AI-muziek en menselijke muziek naast elkaar kunnen bestaan.
              Creativiteit heeft vele vormen, en een goed WK-gevoel is een goed WK-gevoel —
              ongeacht hoe het tot stand is gekomen.
            </p>
          </div>
        </section>

        {/* Hoe het werkt */}
        <section>
          <h2 className="text-2xl font-bold text-white mb-4">Hoe werkt het?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-slate-800 rounded-xl p-5 border border-slate-700">
              <h3 className="font-bold text-orange-400 mb-2">1. Aanmelden</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Artiesten en fans melden nummers aan via ons formulier. We vragen om een
                YouTube-link, categorie-informatie en eerlijkheid over AI-gebruik.
              </p>
            </div>
            <div className="bg-slate-800 rounded-xl p-5 border border-slate-700">
              <h3 className="font-bold text-orange-400 mb-2">2. Beoordeling</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Ons redactieteam beoordeelt elke aanmelding op WK-relevantie en compleetheid.
                Goedgekeurde nummers verschijnen direct in de ranglijst.
              </p>
            </div>
            <div className="bg-slate-800 rounded-xl p-5 border border-slate-700">
              <h3 className="font-bold text-orange-400 mb-2">3. Tracking</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                We houden YouTube-statistieken bij via de YouTube Data API. Views, likes en
                comments worden meerdere keren per dag bijgewerkt.
              </p>
            </div>
            <div className="bg-slate-800 rounded-xl p-5 border border-slate-700">
              <h3 className="font-bold text-orange-400 mb-2">4. Ranglijst</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Op basis van alle statistieken berekenen we een score en stellen we de
                ranglijst samen. Transparantie over de formule staat centraal.
              </p>
            </div>
          </div>
        </section>

        {/* Team */}
        <section>
          <h2 className="text-2xl font-bold text-white mb-4">Het team</h2>
          <div className="text-slate-300 leading-relaxed space-y-4">
            <p>
              WK 2026 Hits is een onafhankelijk initiatief van muziek- en voetballiefhebbers.
              We zijn niet gelieerd aan de KNVB, FIFA of enige platenmaatschappij. Onze
              rankings zijn volledig onafhankelijk en gebaseerd op openbare data.
            </p>
            <p>
              Het platform is gebouwd met moderne webtechnologie: Next.js, Supabase en de
              YouTube Data API. De broncode is geschreven met oog voor snelheid, toegankelijkheid
              en transparantie.
            </p>
          </div>
        </section>

        {/* Meedoen CTA */}
        <section className="bg-gradient-to-r from-orange-600 to-orange-500 rounded-2xl p-8 text-center">
          <h2 className="text-2xl font-bold text-white mb-3">Doe mee!</h2>
          <p className="text-orange-100 mb-6">
            Heb je een WK-nummer gemaakt of ken je een nummer dat er nog niet op staat?
            Meld het aan!
          </p>
          <Link
            href="/aanmelden"
            className="inline-block bg-white text-orange-600 font-bold py-3 px-8 rounded-full hover:bg-orange-50 transition-colors"
          >
            Nummer Aanmelden
          </Link>
        </section>

        {/* Contact */}
        <section>
          <h2 className="text-2xl font-bold text-white mb-4">Contact</h2>
          <p className="text-slate-300">
            Vragen, suggesties of wil je samenwerken? Neem contact op via{' '}
            <a href="mailto:info@wk2026hits.nl" className="text-orange-400 hover:underline">
              info@wk2026hits.nl
            </a>{' '}
            of bezoek onze{' '}
            <Link href="/contact" className="text-orange-400 hover:underline">
              contactpagina
            </Link>
            .
          </p>
        </section>
      </div>
    </div>
  )
}
