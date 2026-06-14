'use client'

import { useState } from 'react'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { CheckCircle, AlertCircle, Loader2 } from 'lucide-react'
import { cn } from '@/lib/utils'

// ─────────────────────────────────────────────────────────────
// Schema
// ─────────────────────────────────────────────────────────────

const AI_TOOLS = ['Suno', 'Udio', 'ElevenLabs', 'Midjourney', 'ChatGPT', 'Anders'] as const

const schema = z.object({
  title: z.string().min(1, 'Titel is verplicht').max(120, 'Titel mag max. 120 tekens bevatten'),
  artist_name: z.string().min(1, 'Artiestennaam is verplicht').max(120, 'Naam mag max. 120 tekens bevatten'),
  email: z.string().email('Voer een geldig e-mailadres in'),
  youtube_url: z
    .string()
    .url('Voer een geldige URL in')
    .optional()
    .or(z.literal('')),
  spotify_url: z
    .string()
    .url('Voer een geldige URL in')
    .optional()
    .or(z.literal('')),
  category: z.enum(['wk_hit', 'ai_hit', 'supporters_hit', 'official']).optional(),
  artist_type: z
    .enum(['bekende_artiest', 'onafhankelijke_artiest', 'supportersgroep', 'collectief', 'onbekend'])
    .optional(),
  ai_status: z
    .enum(['volledig_ai', 'ai_ondersteund', 'geen_ai', 'onbekend'])
    .optional(),
  ai_tools: z.array(z.string()).optional(),
  description: z.string().max(500, 'Omschrijving mag max. 500 tekens bevatten').optional(),
  declaration_accepted: z
    .boolean()
    .refine((v) => v === true, 'Je moet de verklaring accepteren'),
})

type FormData = z.infer<typeof schema>

// ─────────────────────────────────────────────────────────────
// Form field helpers
// ─────────────────────────────────────────────────────────────

interface FieldProps {
  label: string
  htmlFor: string
  error?: string
  required?: boolean
  children: React.ReactNode
}

function Field({ label, htmlFor, error, required, children }: FieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={htmlFor} className="text-sm font-medium text-slate-700">
        {label}
        {required && <span className="text-red-500 ml-0.5">*</span>}
      </label>
      {children}
      {error && (
        <p className="text-xs text-red-600 flex items-center gap-1" role="alert">
          <AlertCircle size={12} aria-hidden="true" />
          {error}
        </p>
      )}
    </div>
  )
}

const inputClass = cn(
  'w-full px-3 py-2.5 text-sm rounded-lg border border-slate-300 bg-white',
  'text-slate-900 placeholder:text-slate-400',
  'focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent',
  'transition-all duration-150'
)

const inputErrorClass = 'border-red-400 focus:ring-red-400'

// ─────────────────────────────────────────────────────────────
// Main component
// ─────────────────────────────────────────────────────────────

export default function SubmissionForm() {
  const [submitState, setSubmitState] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState<string>('')

  const {
    register,
    handleSubmit,
    control,
    watch,
    reset,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      ai_tools: [],
      declaration_accepted: false,
    },
  })

  const watchedAiStatus = watch('ai_status')
  const showAiTools = watchedAiStatus === 'volledig_ai' || watchedAiStatus === 'ai_ondersteund'

  async function onSubmit(data: FormData) {
    setSubmitState('loading')
    setErrorMessage('')
    try {
      const res = await fetch('/api/submissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      if (!res.ok) {
        const json = (await res.json()) as { error?: string }
        throw new Error(json.error ?? `Serverfout (${res.status})`)
      }

      setSubmitState('success')
      reset()
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Er is iets misgegaan. Probeer het opnieuw.'
      setErrorMessage(message)
      setSubmitState('error')
    }
  }

  if (submitState === 'success') {
    return (
      <div className="flex flex-col items-center justify-center text-center py-16 px-6 bg-green-50 rounded-xl border border-green-200">
        <CheckCircle size={48} className="text-green-500 mb-4" aria-hidden="true" />
        <h3 className="text-lg font-bold text-green-900 mb-2">Aanmelding ontvangen!</h3>
        <p className="text-sm text-green-700 mb-6 max-w-sm">
          Bedankt voor je inzending. We beoordelen je nummer zo snel mogelijk en nemen contact met je op.
        </p>
        <button
          type="button"
          onClick={() => setSubmitState('idle')}
          className="px-5 py-2.5 bg-green-600 text-white text-sm font-semibold rounded-lg hover:bg-green-700 transition-colors"
        >
          Nog een nummer aanmelden
        </button>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="flex flex-col gap-6"
      aria-label="Nummer aanmeldformulier"
    >
      {/* Error banner */}
      {submitState === 'error' && (
        <div
          className="flex items-start gap-3 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm"
          role="alert"
        >
          <AlertCircle size={16} className="flex-shrink-0 mt-0.5" aria-hidden="true" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Section: Basisinformatie */}
      <fieldset className="flex flex-col gap-4">
        <legend className="text-base font-bold text-slate-900 mb-1">Basisinformatie</legend>

        <Field label="Titel van het nummer" htmlFor="title" error={errors.title?.message} required>
          <input
            id="title"
            type="text"
            placeholder="bijv. Laat de Leeuw maar Brullen"
            {...register('title')}
            className={cn(inputClass, errors.title && inputErrorClass)}
          />
        </Field>

        <Field label="Artiestennaam" htmlFor="artist_name" error={errors.artist_name?.message} required>
          <input
            id="artist_name"
            type="text"
            placeholder="bijv. c3dr1k"
            {...register('artist_name')}
            className={cn(inputClass, errors.artist_name && inputErrorClass)}
          />
        </Field>

        <Field label="E-mailadres" htmlFor="email" error={errors.email?.message} required>
          <input
            id="email"
            type="email"
            placeholder="jouw@email.nl"
            {...register('email')}
            className={cn(inputClass, errors.email && inputErrorClass)}
          />
        </Field>
      </fieldset>

      {/* Section: Links */}
      <fieldset className="flex flex-col gap-4">
        <legend className="text-base font-bold text-slate-900 mb-1">Links</legend>

        <Field label="YouTube URL" htmlFor="youtube_url" error={errors.youtube_url?.message}>
          <input
            id="youtube_url"
            type="url"
            placeholder="https://www.youtube.com/watch?v=..."
            {...register('youtube_url')}
            className={cn(inputClass, errors.youtube_url && inputErrorClass)}
          />
        </Field>

        <Field label="Spotify URL" htmlFor="spotify_url" error={errors.spotify_url?.message}>
          <input
            id="spotify_url"
            type="url"
            placeholder="https://open.spotify.com/track/..."
            {...register('spotify_url')}
            className={cn(inputClass, errors.spotify_url && inputErrorClass)}
          />
        </Field>
      </fieldset>

      {/* Section: Classificatie */}
      <fieldset className="flex flex-col gap-4">
        <legend className="text-base font-bold text-slate-900 mb-1">Classificatie</legend>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label="Categorie" htmlFor="category" error={errors.category?.message}>
            <select id="category" {...register('category')} className={cn(inputClass, 'cursor-pointer')}>
              <option value="">Selecteer categorie</option>
              <option value="wk_hit">WK Hit</option>
              <option value="ai_hit">AI Hit</option>
              <option value="supporters_hit">Supporters Hit</option>
              <option value="official">Officieel</option>
            </select>
          </Field>

          <Field label="Type artiest" htmlFor="artist_type" error={errors.artist_type?.message}>
            <select id="artist_type" {...register('artist_type')} className={cn(inputClass, 'cursor-pointer')}>
              <option value="">Selecteer type</option>
              <option value="bekende_artiest">Bekende Artiest</option>
              <option value="onafhankelijke_artiest">Onafhankelijke Artiest</option>
              <option value="supportersgroep">Supportersgroep</option>
              <option value="collectief">Collectief</option>
              <option value="onbekend">Onbekend</option>
            </select>
          </Field>
        </div>

        <Field label="AI Status" htmlFor="ai_status" error={errors.ai_status?.message}>
          <select id="ai_status" {...register('ai_status')} className={cn(inputClass, 'cursor-pointer')}>
            <option value="">Selecteer AI-status</option>
            <option value="volledig_ai">Volledig AI — muziek en teksten zijn 100% AI-gegenereerd</option>
            <option value="ai_ondersteund">AI Ondersteund — deels menselijk, deels AI</option>
            <option value="geen_ai">Geen AI — volledig door mensen gemaakt</option>
            <option value="onbekend">Onbekend</option>
          </select>
        </Field>

        {/* AI tools — only shown when AI is used */}
        {showAiTools && (
          <Field label="Gebruikte AI tools" htmlFor="ai_tools">
            <Controller
              name="ai_tools"
              control={control}
              render={({ field }) => (
                <div className="flex flex-wrap gap-3 pt-1">
                  {AI_TOOLS.map((tool) => {
                    const checked = (field.value ?? []).includes(tool)
                    return (
                      <label
                        key={tool}
                        className={cn(
                          'flex items-center gap-2 px-3 py-2 rounded-lg border cursor-pointer text-sm transition-all',
                          checked
                            ? 'bg-purple-50 border-purple-300 text-purple-800 font-medium'
                            : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
                        )}
                      >
                        <input
                          type="checkbox"
                          value={tool}
                          checked={checked}
                          onChange={(e) => {
                            const current = field.value ?? []
                            if (e.target.checked) {
                              field.onChange([...current, tool])
                            } else {
                              field.onChange(current.filter((t) => t !== tool))
                            }
                          }}
                          className="sr-only"
                        />
                        <span
                          className={cn(
                            'w-4 h-4 rounded border-2 flex items-center justify-center flex-shrink-0',
                            checked ? 'bg-purple-600 border-purple-600' : 'border-slate-300'
                          )}
                          aria-hidden="true"
                        >
                          {checked && (
                            <svg className="w-2.5 h-2.5 text-white" viewBox="0 0 12 12" fill="currentColor">
                              <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                          )}
                        </span>
                        {tool}
                      </label>
                    )
                  })}
                </div>
              )}
            />
          </Field>
        )}
      </fieldset>

      {/* Section: Beschrijving */}
      <Field label="Omschrijving" htmlFor="description" error={errors.description?.message}>
        <textarea
          id="description"
          rows={4}
          placeholder="Vertel iets over het nummer, het ontstaan, en wat het WK-gevoel voor jou betekent..."
          {...register('description')}
          className={cn(inputClass, 'resize-none', errors.description && inputErrorClass)}
        />
        <p className="text-xs text-slate-400 text-right -mt-1">Max. 500 tekens</p>
      </Field>

      {/* Declaration */}
      <div className="flex flex-col gap-2">
        <label className={cn('flex items-start gap-3 cursor-pointer group')}>
          <input
            type="checkbox"
            {...register('declaration_accepted')}
            className="mt-0.5 w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
          />
          <span className="text-sm text-slate-600 leading-relaxed">
            Ik verklaar dat ik toestemming heb om dit nummer aan te melden, dat de opgegeven informatie
            naar beste weten correct is, en dat ik akkoord ga met de{' '}
            <a href="/voorwaarden" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">
              voorwaarden
            </a>{' '}
            van WK 2026 Hits.
          </span>
        </label>
        {errors.declaration_accepted && (
          <p className="text-xs text-red-600 flex items-center gap-1 ml-7" role="alert">
            <AlertCircle size={12} aria-hidden="true" />
            {errors.declaration_accepted.message}
          </p>
        )}
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={submitState === 'loading'}
        className={cn(
          'w-full py-3 px-6 rounded-lg font-semibold text-sm transition-all duration-150',
          'bg-orange-500 text-white hover:bg-orange-600 active:bg-orange-700',
          'focus:outline-none focus:ring-2 focus:ring-orange-400 focus:ring-offset-2',
          'disabled:opacity-60 disabled:cursor-not-allowed',
          'flex items-center justify-center gap-2'
        )}
      >
        {submitState === 'loading' ? (
          <>
            <Loader2 size={16} className="animate-spin" aria-hidden="true" />
            Aanmelding versturen...
          </>
        ) : (
          'Nummer aanmelden'
        )}
      </button>
    </form>
  )
}
