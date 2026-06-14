import type { Metadata } from 'next'
import Link from 'next/link'
import SubmissionForm from '@/components/forms/SubmissionForm'

export const metadata: Metadata = {
  title: 'Jouw Hit Aanmelden',
  description:
    'Meld jouw Nederlandse WK 2026-nummer aan voor de hitlijst. Alle artiesten zijn welkom — ook AI-makers!',
}

export default function AanmeldenPage() {
  return (
    <div className="bg-slate-900 min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-br from-orange-600 to-orange-500 py-12 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <div className="text-5xl mb-4" aria-hidden="true">🎵</div>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">
            Meld Jouw WK Hit Aan
          </h1>
          <p className="text-orange-100 text-lg max-w-xl mx-auto leading-relaxed">
            Heb je een WK 2026-nummer gemaakt? Meld het aan en laat de hele wereld meegenieten
            van jouw oranje enthousiasme!
          </p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-12">
        {/* Info blocks */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
          <div className="bg-slate-800 rounded-xl p-5 border border-slate-700 text-center">
            <div className="text-3xl mb-2" aria-hidden="true">⚽</div>
            <h3 className="font-bold text-white text-sm mb-1">WK-thema</h3>
            <p className="text-slate-400 text-xs">
              Het nummer moet over het WK 2026 gaan of een duidelijk WK-gevoel hebben.
            </p>
          </div>
          <div className="bg-slate-800 rounded-xl p-5 border border-slate-700 text-center">
            <div className="text-3xl mb-2" aria-hidden="true">🤖</div>
            <h3 className="font-bold text-white text-sm mb-1">AI Welkom</h3>
            <p className="text-slate-400 text-xs">
              AI-gegenereerde muziek is nadrukkelijk welkom! Wees transparant over welke tools
              je hebt gebruikt.
            </p>
          </div>
          <div className="bg-slate-800 rounded-xl p-5 border border-slate-700 text-center">
            <div className="text-3xl mb-2" aria-hidden="true">🎯</div>
            <h3 className="font-bold text-white text-sm mb-1">Vrije toegang</h3>
            <p className="text-slate-400 text-xs">
              Aanmelden is gratis en vrijblijvend. Iedereen kan een nummer aanmelden —
              van grote artiesten tot fans.
            </p>
          </div>
        </div>

        {/* Requirements */}
        <div className="bg-blue-900/30 border border-blue-800/50 rounded-xl p-5 mb-8">
          <h2 className="font-bold text-blue-300 mb-3">Wat hebben we nodig?</h2>
          <ul className="space-y-2 text-slate-300 text-sm">
            <li className="flex items-start gap-2">
              <span className="text-orange-400 mt-0.5">✓</span>
              <span>Titel en artiestennaam van het nummer</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-orange-400 mt-0.5">✓</span>
              <span>YouTube-link (sterk aanbevolen voor tracking)</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-orange-400 mt-0.5">✓</span>
              <span>Eerlijke opgave van AI-gebruik</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-orange-400 mt-0.5">✓</span>
              <span>Je e-mailadres (alleen voor communicatie over je aanmelding)</span>
            </li>
          </ul>
        </div>

        {/* The form */}
        <div className="bg-slate-800 rounded-2xl p-6 md:p-8 border border-slate-700">
          <h2 className="text-xl font-bold text-white mb-6">Aanmeldformulier</h2>
          <SubmissionForm />
        </div>

        {/* FAQ */}
        <div className="mt-10 space-y-4">
          <h2 className="text-xl font-bold text-white">Veelgestelde vragen</h2>

          <details className="bg-slate-800 border border-slate-700 rounded-xl">
            <summary className="px-5 py-4 font-medium text-white cursor-pointer hover:text-orange-400 transition-colors">
              Hoe lang duurt de beoordeling?
            </summary>
            <p className="px-5 pb-4 text-slate-400 text-sm leading-relaxed">
              We proberen aanmeldingen binnen 48 uur te beoordelen. Bij grote aantallen
              aanmeldingen kan het iets langer duren. Je ontvangt een e-mail zodra je nummer
              is beoordeeld.
            </p>
          </details>

          <details className="bg-slate-800 border border-slate-700 rounded-xl">
            <summary className="px-5 py-4 font-medium text-white cursor-pointer hover:text-orange-400 transition-colors">
              Mijn nummer staat op Spotify maar niet op YouTube — kan ik het nog aanmelden?
            </summary>
            <p className="px-5 pb-4 text-slate-400 text-sm leading-relaxed">
              Ja! Een YouTube-link is sterk aanbevolen omdat we die gebruiken voor
              statistieken, maar niet verplicht. Voeg dan je Spotify-link toe als alternatief.
            </p>
          </details>

          <details className="bg-slate-800 border border-slate-700 rounded-xl">
            <summary className="px-5 py-4 font-medium text-white cursor-pointer hover:text-orange-400 transition-colors">
              Wat als mijn nummer wordt afgewezen?
            </summary>
            <p className="px-5 pb-4 text-slate-400 text-sm leading-relaxed">
              Je ontvangt een e-mail met de reden voor afwijzing. Meestal is het omdat het
              nummer niet duidelijk genoeg over het WK 2026 gaat. Soms kun je je aanmelding
              aanpassen en opnieuw indienen.
            </p>
          </details>

          <details className="bg-slate-800 border border-slate-700 rounded-xl">
            <summary className="px-5 py-4 font-medium text-white cursor-pointer hover:text-orange-400 transition-colors">
              Hoe wordt mijn nummer gerangschikt?
            </summary>
            <p className="px-5 pb-4 text-slate-400 text-sm leading-relaxed">
              De ranking is gebaseerd op een combinatie van YouTube-statistieken, trending
              groei, engagement en momentum.{' '}
              <Link href="/ranking-uitleg" className="text-orange-400 hover:underline">
                Lees de volledige uitleg hier.
              </Link>
            </p>
          </details>
        </div>
      </div>
    </div>
  )
}
