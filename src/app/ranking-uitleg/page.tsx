import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Hoe werkt de Ranking?',
  description:
    'Transparante uitleg van de WK 2026 Hits rankingformule. Bekijk hoe we views, trending, engagement en meer combineren tot één score.',
}

const factors = [
  {
    icon: '👁️',
    name: 'Populariteitsscore',
    weight: 30,
    color: 'bg-blue-500',
    description:
      'De ruwe populariteitsscore is gebaseerd op het totale aantal YouTube-views ten opzichte van het meest bekeken nummer in de lijst. Dit geeft een relatief beeld van hoe populair een nummer is vergeleken met andere nummers.',
    details: ['YouTube views (absoluut)', 'Normalisatie t.o.v. #1 nummer', 'Spotify streams (als beschikbaar)'],
  },
  {
    icon: '📈',
    name: 'Trending Score',
    weight: 25,
    color: 'bg-red-500',
    description:
      'De trending score meet hoe snel een nummer groeit. We vergelijken de views van de afgelopen 24 uur met die van de vorige 24 uur. Een nummer dat verdubbelt in views scoort hoger dan een populair nummer dat stilstaat.',
    details: ['Groei in views (24u vs 24u)', 'Relatieve stijging in likes', 'Stijging in reacties'],
  },
  {
    icon: '💬',
    name: 'Engagementscore',
    weight: 20,
    color: 'bg-green-500',
    description:
      'Engagement meet hoe actief mensen reageren op een nummer. Een hoge like/view ratio of veel reacties vergeleken met het aantal views wijst op een betrokken publiek — dat telt extra mee.',
    details: ['Likes per 1000 views', 'Comments per 1000 views', 'Reactiekwaliteit (lengte reacties)'],
  },
  {
    icon: '🚀',
    name: 'Momentumscore',
    weight: 15,
    color: 'bg-purple-500',
    description:
      'Momentum kijkt naar de consistentie van groei over een langere periode (7 dagen). Een nummer dat elke dag blijft groeien heeft meer momentum dan een nummer dat één virale dag had maar daarna instortte.',
    details: ['7-daagse groeitrend', 'Consistentie van groei', 'Herstel na dips'],
  },
  {
    icon: '✅',
    name: 'Verificatiebonus',
    weight: 5,
    color: 'bg-cyan-500',
    description:
      'Geverifieerde nummers ontvangen een kleine bonus. Verificatie betekent dat we hebben bevestigd dat het nummer authentiek is en dat de ingediende informatie klopt (artiest, AI-status, etc.).',
    details: ['Geverifieerd door redactie', 'Correcte AI-disclosure', 'Authentieke informatie'],
  },
  {
    icon: '⭐',
    name: 'Uitgelicht Bonus',
    weight: 5,
    color: 'bg-orange-500',
    description:
      'Uitgelichte nummers ontvangen een redactionele bonus. We markeren nummers als "uitgelicht" wanneer ze bijzonder bijdragen aan de diversiteit van de lijst, bijvoorbeeld een uniek AI-experiment of een opvallend supportersinitiatief.',
    details: ['Redactionele keuze', 'Diversiteitsbonus', 'WK-relevantie'],
  },
]

export default function RankingUitlegPage() {
  return (
    <div className="bg-slate-900 min-h-screen text-slate-100">
      {/* Header */}
      <div className="bg-blue-900 py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">
            Hoe werkt de Ranking?
          </h1>
          <p className="text-blue-200 text-lg max-w-2xl">
            Volledige transparantie over hoe wij de WK 2026 Hitlijst samenstellen.
            Geen zwarte dozen — alles openbaar.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-12">
        {/* Intro */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-white mb-4">De formule</h2>
          <p className="text-slate-300 leading-relaxed mb-4">
            Onze ranking is gebaseerd op een gewogen combinatie van 6 factoren. Elke factor
            heeft een eigen gewicht (uitgedrukt in procenten). De totale score loopt van 0 tot 100.
          </p>
          <p className="text-slate-300 leading-relaxed">
            We updaten de ranking meerdere keren per dag op basis van verse YouTube-data.
            Daardoor kan een nummer snel stijgen als het viraal gaat.
          </p>
        </section>

        {/* Visual score breakdown */}
        <section className="bg-slate-800 rounded-2xl p-6 mb-12 border border-slate-700">
          <h2 className="text-xl font-bold text-white mb-6">Gewichtsverdeling</h2>
          <div className="space-y-3">
            {factors.map((f) => (
              <div key={f.name}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-slate-300 font-medium">
                    {f.icon} {f.name}
                  </span>
                  <span className="text-white font-bold">{f.weight}%</span>
                </div>
                <div className="h-3 bg-slate-700 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${f.color} rounded-full`}
                    style={{ width: `${f.weight}%` }}
                    aria-label={`${f.name}: ${f.weight}%`}
                  />
                </div>
              </div>
            ))}
          </div>
          <p className="text-slate-500 text-xs mt-4">
            Totaal: 100% — Alle gewichten optellen tot een gecombineerde score van 0-100
          </p>
        </section>

        {/* Factor deep dives */}
        <section>
          <h2 className="text-2xl font-bold text-white mb-6">Factoren in detail</h2>
          <div className="space-y-6">
            {factors.map((f, i) => (
              <div key={f.name} className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden">
                <div className="flex items-center gap-4 p-5 border-b border-slate-700">
                  <span className="text-2xl" aria-hidden="true">{f.icon}</span>
                  <div className="flex-1">
                    <h3 className="font-bold text-white text-lg">{f.name}</h3>
                    <div className="flex items-center gap-2 mt-1">
                      <div className={`h-2 w-24 ${f.color} rounded-full`} />
                      <span className="text-sm font-bold text-white">{f.weight}% gewicht</span>
                    </div>
                  </div>
                  <div className="w-12 h-12 bg-slate-700 rounded-full flex items-center justify-center font-black text-white text-lg">
                    {i + 1}
                  </div>
                </div>
                <div className="p-5">
                  <p className="text-slate-300 text-sm leading-relaxed mb-4">{f.description}</p>
                  <div>
                    <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                      Meetpunten
                    </div>
                    <ul className="space-y-1">
                      {f.details.map((d) => (
                        <li key={d} className="flex items-center gap-2 text-sm text-slate-400">
                          <span className="text-orange-400 text-xs" aria-hidden="true">▸</span>
                          {d}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Update frequency */}
        <section className="mt-12 bg-blue-900/30 border border-blue-800/50 rounded-xl p-6">
          <h2 className="text-xl font-bold text-white mb-3">Update frequentie</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-slate-300">
            <div>
              <div className="font-bold text-blue-300 mb-1">Elke 6 uur</div>
              <p>YouTube statistieken worden via de YouTube Data API opgehaald</p>
            </div>
            <div>
              <div className="font-bold text-blue-300 mb-1">Elke 6 uur</div>
              <p>Ranking scores worden herberekend op basis van verse data</p>
            </div>
            <div>
              <div className="font-bold text-blue-300 mb-1">Realtime</div>
              <p>Nieuwe aanmeldingen en statuswijzigingen worden direct verwerkt</p>
            </div>
          </div>
        </section>

        {/* AI fairness note */}
        <section className="mt-8 bg-purple-900/30 border border-purple-800/50 rounded-xl p-6">
          <h2 className="text-xl font-bold text-white mb-3">
            <span className="text-purple-400 mr-2" aria-hidden="true">🤖</span>
            AI-nummers en eerlijkheid
          </h2>
          <p className="text-slate-300 text-sm leading-relaxed">
            AI-nummers concurreren op gelijke voet met menselijk gemaakte nummers in de
            ranglijst. We geloven dat de luisteraar de uiteindelijke rechter is. Tegelijkertijd
            zijn we volledig transparant over AI-gebruik, zodat de luisteraar altijd weet
            wat hij of zij beluistert. AI-nummers worden niet beloond of bestraft op basis
            van hun AI-status in de rankingformule.
          </p>
        </section>

        {/* CTA */}
        <div className="mt-12 text-center">
          <p className="text-slate-400 mb-4">
            Vragen over de ranking? Neem contact met ons op.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link
              href="/ranking"
              className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-8 rounded-full transition-colors"
            >
              Bekijk de Ranglijst
            </Link>
            <Link
              href="/contact"
              className="border-2 border-slate-600 text-slate-300 hover:border-slate-500 hover:text-white font-bold py-3 px-8 rounded-full transition-colors"
            >
              Stel een vraag
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
