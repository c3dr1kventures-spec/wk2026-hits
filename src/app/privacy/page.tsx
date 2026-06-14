import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Privacybeleid',
  description: 'Het privacybeleid van WK 2026 Hits. Lees hoe we omgaan met jouw persoonsgegevens.',
}

export default function PrivacyPage() {
  const lastUpdated = '1 januari 2026'

  return (
    <div className="bg-slate-900 min-h-screen text-slate-100">
      <div className="bg-blue-900 py-10 px-4">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl font-bold text-white mb-2">Privacybeleid</h1>
          <p className="text-blue-200 text-sm">Laatst bijgewerkt: {lastUpdated}</p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-12 prose prose-slate max-w-none">
        <div className="space-y-8 text-slate-300">
          <section>
            <h2 className="text-xl font-bold text-white mb-3">1. Wie zijn wij?</h2>
            <p className="leading-relaxed">
              WK 2026 Hits is een onafhankelijk platform voor het ontdekken en volgen van
              Nederlandse WK 2026-muziek. Wij zijn gevestigd in Nederland en verwerken
              persoonsgegevens conform de Algemene Verordening Gegevensbescherming (AVG).
              U kunt contact opnemen via{' '}
              <a href="mailto:info@wk2026hits.nl" className="text-orange-400 hover:underline">
                info@wk2026hits.nl
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3">2. Welke gegevens verzamelen we?</h2>
            <p className="leading-relaxed mb-3">
              Wij verwerken alleen gegevens die noodzakelijk zijn voor de werking van het platform:
            </p>
            <ul className="space-y-2 list-disc list-inside">
              <li>
                <strong className="text-white">Aanmeldingen:</strong> naam van de artiest, e-mailadres,
                YouTube/Spotify URL en informatie over het nummer. Dit gebruiken we uitsluitend
                om aanmeldingen te beoordelen en contact op te nemen over de status.
              </li>
              <li>
                <strong className="text-white">Serverlogboeken:</strong> IP-adres, browsersoftware,
                datum en tijd van bezoek. Deze gegevens worden maximaal 30 dagen bewaard en
                worden alleen gebruikt voor beveiliging en foutopsporing.
              </li>
              <li>
                <strong className="text-white">Cookies:</strong> Wij gebruiken geen tracking-
                of advertentiecookies. Alleen functionele cookies voor het goed functioneren
                van de website.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3">3. Hoe gebruiken we uw gegevens?</h2>
            <p className="leading-relaxed mb-3">Wij gebruiken uw persoonsgegevens voor:</p>
            <ul className="space-y-2 list-disc list-inside">
              <li>Het beoordelen en verwerken van nummer-aanmeldingen</li>
              <li>Het sturen van statusupdates over uw aanmelding (per e-mail)</li>
              <li>Het beveiligen van ons platform tegen misbruik</li>
              <li>Het bijhouden van statistieken (geanonimiseerd)</li>
            </ul>
            <p className="mt-3 leading-relaxed">
              Wij verkopen, verhuren of delen uw persoonsgegevens nooit met derden voor
              commerciële doeleinden.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3">4. Bewaartermijnen</h2>
            <ul className="space-y-2 list-disc list-inside">
              <li>Aanmeldingsgegevens: 2 jaar na de laatste statuswijziging</li>
              <li>E-mailcorrespondentie: 1 jaar</li>
              <li>Serverlogboeken: maximaal 30 dagen</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3">5. Uw rechten</h2>
            <p className="leading-relaxed mb-3">
              Op grond van de AVG heeft u de volgende rechten:
            </p>
            <ul className="space-y-2 list-disc list-inside">
              <li><strong className="text-white">Inzage:</strong> U kunt opvragen welke gegevens wij van u verwerken.</li>
              <li><strong className="text-white">Correctie:</strong> U kunt onjuiste gegevens laten corrigeren.</li>
              <li><strong className="text-white">Verwijdering:</strong> U kunt verzoeken uw gegevens te verwijderen.</li>
              <li><strong className="text-white">Bezwaar:</strong> U kunt bezwaar maken tegen de verwerking van uw gegevens.</li>
              <li><strong className="text-white">Overdraagbaarheid:</strong> U kunt uw gegevens in een leesbaar formaat opvragen.</li>
            </ul>
            <p className="mt-3 leading-relaxed">
              U kunt uw rechten uitoefenen door een e-mail te sturen naar{' '}
              <a href="mailto:info@wk2026hits.nl" className="text-orange-400 hover:underline">
                info@wk2026hits.nl
              </a>
              . We reageren binnen 30 dagen.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3">6. Derde partijen</h2>
            <p className="leading-relaxed mb-3">
              Wij maken gebruik van de volgende derde partijen:
            </p>
            <ul className="space-y-2 list-disc list-inside">
              <li>
                <strong className="text-white">YouTube (Google LLC):</strong> Voor het inladen
                van YouTube-video&apos;s en het ophalen van statistieken via de YouTube Data API.
                Google heeft een eigen privacybeleid van toepassing.
              </li>
              <li>
                <strong className="text-white">Spotify:</strong> Voor het tonen van Spotify-spelers.
                Spotify heeft een eigen privacybeleid van toepassing.
              </li>
              <li>
                <strong className="text-white">Supabase:</strong> Onze database-provider.
                Gegevens worden opgeslagen op servers in de Europese Unie.
              </li>
              <li>
                <strong className="text-white">Vercel:</strong> Onze hosting-provider.
                Servers bevinden zich in de EU (Frankfurt).
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3">7. Beveiliging</h2>
            <p className="leading-relaxed">
              Wij treffen passende technische en organisatorische maatregelen om uw
              persoonsgegevens te beveiligen tegen verlies, diefstal of ongeautoriseerde
              toegang. Alle verbindingen zijn versleuteld via HTTPS. Toegang tot de
              persoonsgegevens is beperkt tot geautoriseerde medewerkers.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3">8. Klachten</h2>
            <p className="leading-relaxed">
              Als u een klacht heeft over de verwerking van uw persoonsgegevens, kunt u
              contact opnemen via{' '}
              <a href="mailto:info@wk2026hits.nl" className="text-orange-400 hover:underline">
                info@wk2026hits.nl
              </a>
              . U heeft ook het recht een klacht in te dienen bij de Autoriteit
              Persoonsgegevens (
              <a
                href="https://www.autoriteitpersoonsgegevens.nl"
                target="_blank"
                rel="noopener noreferrer"
                className="text-orange-400 hover:underline"
              >
                www.autoriteitpersoonsgegevens.nl
              </a>
              ).
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3">9. Wijzigingen</h2>
            <p className="leading-relaxed">
              Wij behouden ons het recht voor dit privacybeleid aan te passen. Bij
              substantiële wijzigingen plaatsen we een mededeling op de website. Wij
              adviseren u dit beleid regelmatig te raadplegen.
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}
