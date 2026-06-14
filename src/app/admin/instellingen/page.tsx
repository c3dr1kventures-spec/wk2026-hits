import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Instellingen',
}

export default function AdminInstellingenPage() {
  return (
    <div className="p-8 text-slate-100">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white">Instellingen</h1>
        <p className="text-slate-400 text-sm mt-1">Platform- en rankingconfiguratie</p>
      </div>

      <div className="max-w-2xl space-y-6">
        {/* Ranking settings */}
        <section className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-700">
            <h2 className="font-bold text-white">Ranking Configuratie</h2>
            <p className="text-slate-400 text-xs mt-0.5">Gewichten van de rankingformule</p>
          </div>
          <div className="p-6 space-y-4">
            {[
              { label: 'Populariteitsscore gewicht', value: '30', suffix: '%' },
              { label: 'Trending score gewicht', value: '25', suffix: '%' },
              { label: 'Engagement gewicht', value: '20', suffix: '%' },
              { label: 'Momentum gewicht', value: '15', suffix: '%' },
              { label: 'Verificatie bonus', value: '5', suffix: '%' },
              { label: 'Uitgelicht bonus', value: '5', suffix: '%' },
            ].map((item) => (
              <div key={item.label} className="flex items-center justify-between gap-4">
                <label className="text-slate-300 text-sm">{item.label}</label>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    defaultValue={item.value}
                    min="0"
                    max="100"
                    className="w-20 bg-slate-700 border border-slate-600 text-white text-sm rounded-lg px-3 py-2 text-right focus:outline-none focus:ring-2 focus:ring-orange-500"
                  />
                  <span className="text-slate-400 text-sm">{item.suffix}</span>
                </div>
              </div>
            ))}
            <div className="pt-2">
              <button
                type="button"
                className="bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors"
              >
                Opslaan
              </button>
            </div>
          </div>
        </section>

        {/* Update settings */}
        <section className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-700">
            <h2 className="font-bold text-white">Update Frequentie</h2>
            <p className="text-slate-400 text-xs mt-0.5">Hoe vaak statistieken worden bijgewerkt</p>
          </div>
          <div className="p-6 space-y-4">
            <div className="flex items-center justify-between gap-4">
              <label className="text-slate-300 text-sm">YouTube stats update interval</label>
              <select className="bg-slate-700 border border-slate-600 text-white text-sm rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500">
                <option value="1">Elk uur</option>
                <option value="6" selected>Elke 6 uur</option>
                <option value="12">Elke 12 uur</option>
                <option value="24">Dagelijks</option>
              </select>
            </div>
            <div className="flex items-center justify-between gap-4">
              <label className="text-slate-300 text-sm">Ranking herberekening interval</label>
              <select className="bg-slate-700 border border-slate-600 text-white text-sm rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500">
                <option value="1">Elk uur</option>
                <option value="6" selected>Elke 6 uur</option>
                <option value="24">Dagelijks</option>
              </select>
            </div>
            <div className="pt-2">
              <button
                type="button"
                className="bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors"
              >
                Opslaan
              </button>
            </div>
          </div>
        </section>

        {/* Submission settings */}
        <section className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-700">
            <h2 className="font-bold text-white">Aanmeldingen</h2>
            <p className="text-slate-400 text-xs mt-0.5">Instellingen voor nummer-aanmeldingen</p>
          </div>
          <div className="p-6 space-y-4">
            <div className="flex items-center justify-between gap-4">
              <div>
                <label className="text-slate-300 text-sm">Aanmeldingen accepteren</label>
                <p className="text-slate-500 text-xs mt-0.5">Sta nieuwe aanmeldingen toe via het formulier</p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked="true"
                className="relative inline-flex h-6 w-11 items-center rounded-full bg-green-600 transition-colors focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 focus:ring-offset-slate-800"
              >
                <span className="translate-x-6 inline-block h-4 w-4 transform rounded-full bg-white transition-transform" />
              </button>
            </div>
            <div className="flex items-center justify-between gap-4">
              <div>
                <label className="text-slate-300 text-sm">AI-nummers accepteren</label>
                <p className="text-slate-500 text-xs mt-0.5">Sta AI-gegenereerde nummers toe</p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked="true"
                className="relative inline-flex h-6 w-11 items-center rounded-full bg-green-600 transition-colors focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 focus:ring-offset-slate-800"
              >
                <span className="translate-x-6 inline-block h-4 w-4 transform rounded-full bg-white transition-transform" />
              </button>
            </div>
            <div className="flex items-center justify-between gap-4">
              <label className="text-slate-300 text-sm">Max. aanmeldingen per IP per dag</label>
              <input
                type="number"
                defaultValue="3"
                min="1"
                max="20"
                className="w-20 bg-slate-700 border border-slate-600 text-white text-sm rounded-lg px-3 py-2 text-right focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>
            <div className="pt-2">
              <button
                type="button"
                className="bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors"
              >
                Opslaan
              </button>
            </div>
          </div>
        </section>

        {/* Danger zone */}
        <section className="bg-red-900/20 rounded-xl border border-red-800/50 overflow-hidden">
          <div className="px-6 py-4 border-b border-red-800/30">
            <h2 className="font-bold text-red-300">Gevaarlijke Acties</h2>
            <p className="text-red-400/70 text-xs mt-0.5">Let op: deze acties zijn onomkeerbaar</p>
          </div>
          <div className="p-6 space-y-3">
            <button
              type="button"
              className="text-red-400 hover:text-red-300 text-sm border border-red-800/50 hover:border-red-700 px-4 py-2 rounded-lg transition-colors"
            >
              Cache leegmaken
            </button>
            <div className="block">
              <button
                type="button"
                className="text-red-400 hover:text-red-300 text-sm border border-red-800/50 hover:border-red-700 px-4 py-2 rounded-lg transition-colors"
              >
                Alle scores herberekenen
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
