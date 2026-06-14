import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Gebruiksvoorwaarden',
  description: 'De gebruiksvoorwaarden van WK 2026 Hits. Lees de regels voor aanmeldingen en gebruik van het platform.',
}

export default function VoorwaardenPage() {
  const lastUpdated = '1 januari 2026'

  return (
    <div className="bg-slate-900 min-h-screen text-slate-100">
      <div className="bg-blue-900 py-10 px-4">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl font-bold text-white mb-2">Gebruiksvoorwaarden</h1>
          <p className="text-blue-200 text-sm">Laatst bijgewerkt: {lastUpdated}</p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-12">
        <div className="space-y-8 text-slate-300">
          <section>
            <h2 className="text-xl font-bold text-white mb-3">1. Algemeen</h2>
            <p className="leading-relaxed">
              Door gebruik te maken van WK 2026 Hits (hierna: &quot;het Platform&quot;) gaat
              u akkoord met deze gebruiksvoorwaarden. Het Platform is een dienst van WK 2026 Hits
              en biedt een ranglijst van Nederlandse WK 2026-muziek.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3">2. Aanmelden van nummers</h2>
            <p className="leading-relaxed mb-3">
              Bij het aanmelden van een nummer gaat u akkoord met het volgende:
            </p>
            <ul className="space-y-3 list-disc list-inside">
              <li className="leading-relaxed">
                U bezit de rechten op het ingediende nummer of heeft toestemming van de
                rechthebbende om het nummer aan te melden.
              </li>
              <li className="leading-relaxed">
                De door u opgegeven informatie is naar beste weten correct, inclusief de
                AI-status van het nummer.
              </li>
              <li className="leading-relaxed">
                U geeft WK 2026 Hits toestemming om het nummer op het Platform te tonen,
                inclusief titel, artiestennaam, cover en statistieken.
              </li>
              <li className="leading-relaxed">
                Het nummer heeft een duidelijk verband met het Wereldkampioenschap voetbal 2026
                en/of de Nederlandse voetbalploeg.
              </li>
              <li className="leading-relaxed">
                Het nummer bevat geen illegale inhoud, haatzaaiende taal, discriminatie of
                inhoud die inbreuk maakt op rechten van derden.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3">3. AI-muziek</h2>
            <p className="leading-relaxed">
              WK 2026 Hits verwelkomt AI-gegenereerde muziek nadrukkelijk. Bij het aanmelden
              van een nummer waarbij AI is gebruikt, bent u verplicht dit eerlijk op te geven.
              Opzettelijk verkeerde informatie verstrekken over AI-gebruik kan leiden tot
              verwijdering van het nummer en blokkering van toekomstige aanmeldingen.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3">4. Beoordeling en weigering</h2>
            <p className="leading-relaxed">
              WK 2026 Hits behoudt zich het recht voor om aangemelde nummers te beoordelen
              en te weigeren of te verwijderen zonder opgave van redenen. In de praktijk
              communiceren we bij weigering altijd de reden via e-mail. Criteria voor weigering:
            </p>
            <ul className="mt-3 space-y-1 list-disc list-inside">
              <li>Onvoldoende WK-relevantie</li>
              <li>Onvolledige of misleidende informatie</li>
              <li>Inbreuk op auteursrechten of andere rechten</li>
              <li>Aanstootgevende of illegale inhoud</li>
              <li>Duplicaataanmelding</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3">5. Auteursrecht</h2>
            <p className="leading-relaxed">
              De inhoud op WK 2026 Hits — waaronder teksten, logo&apos;s, het rankingalgoritme
              en de website-opmaak — is eigendom van WK 2026 Hits of de betreffende
              rechthebbenden. Niets van het Platform mag worden verveelvoudigd of openbaar
              gemaakt zonder schriftelijke toestemming.
            </p>
            <p className="leading-relaxed mt-3">
              De ingediende nummers blijven eigendom van de respectievelijke artiesten. WK 2026
              Hits verkrijgt alleen het recht om het nummer op het Platform te tonen.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3">6. Aansprakelijkheid</h2>
            <p className="leading-relaxed">
              WK 2026 Hits is niet aansprakelijk voor schade die voortvloeit uit:
            </p>
            <ul className="mt-3 space-y-1 list-disc list-inside">
              <li>Onjuistheden in de ranglijst of statistieken</li>
              <li>Tijdelijke onbeschikbaarheid van het Platform</li>
              <li>Gebruik van externe diensten (YouTube, Spotify)</li>
              <li>Beslissingen op basis van informatie op het Platform</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3">7. Statistieken en ranking</h2>
            <p className="leading-relaxed">
              De rankingstatistieken op WK 2026 Hits zijn indicatief. Ze zijn gebaseerd op
              openbaar beschikbare YouTube-data. Wij garanderen niet de juistheid of volledigheid
              van de statistieken. De ranking heeft geen officiële status en wordt niet erkend
              door de KNVB, FIFA of andere organisaties.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3">8. Toepasselijk recht</h2>
            <p className="leading-relaxed">
              Op deze voorwaarden is Nederlands recht van toepassing. Geschillen worden
              voorgelegd aan de bevoegde rechter in Nederland.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3">9. Wijzigingen</h2>
            <p className="leading-relaxed">
              WK 2026 Hits behoudt het recht deze voorwaarden te wijzigen. Voortgezet
              gebruik van het Platform na een wijziging geldt als aanvaarding van de
              nieuwe voorwaarden.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3">10. Contact</h2>
            <p className="leading-relaxed">
              Vragen over deze voorwaarden? Stuur een e-mail naar{' '}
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
    </div>
  )
}
