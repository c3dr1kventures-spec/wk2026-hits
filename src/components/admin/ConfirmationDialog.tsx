'use client'

import { useEffect, useRef, useCallback } from 'react'
import { AlertTriangle, X, Loader2 } from 'lucide-react'
import { cn } from '@/lib/utils'

interface ConfirmationDialogProps {
  isOpen: boolean
  title: string
  description?: string
  confirmLabel?: string
  cancelLabel?: string
  onConfirm: () => void | Promise<void>
  onCancel: () => void
  isLoading?: boolean
  variant?: 'danger' | 'warning' | 'info'
}

const variantStyles = {
  danger: {
    icon: 'text-red-500 bg-red-50',
    button: 'bg-red-600 hover:bg-red-700 focus:ring-red-500',
  },
  warning: {
    icon: 'text-yellow-500 bg-yellow-50',
    button: 'bg-yellow-500 hover:bg-yellow-600 focus:ring-yellow-400',
  },
  info: {
    icon: 'text-blue-500 bg-blue-50',
    button: 'bg-blue-600 hover:bg-blue-700 focus:ring-blue-500',
  },
}

export default function ConfirmationDialog({
  isOpen,
  title,
  description,
  confirmLabel = 'Bevestigen',
  cancelLabel = 'Annuleren',
  onConfirm,
  onCancel,
  isLoading = false,
  variant = 'danger',
}: ConfirmationDialogProps) {
  const dialogRef = useRef<HTMLDivElement>(null)
  const confirmButtonRef = useRef<HTMLButtonElement>(null)
  const styles = variantStyles[variant]

  // Focus trap + initial focus on confirm button
  useEffect(() => {
    if (isOpen) {
      // Small delay to allow transition
      const timer = setTimeout(() => {
        confirmButtonRef.current?.focus()
      }, 50)
      return () => clearTimeout(timer)
    }
  }, [isOpen])

  // Close on Escape
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !isLoading) {
        onCancel()
      }
    },
    [onCancel, isLoading]
  )

  useEffect(() => {
    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown)
      // Prevent body scroll
      document.body.style.overflow = 'hidden'
      return () => {
        document.removeEventListener('keydown', handleKeyDown)
        document.body.style.overflow = ''
      }
    }
  }, [isOpen, handleKeyDown])

  if (!isOpen) return null

  async function handleConfirm() {
    await onConfirm()
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="dialog-title"
      aria-describedby={description ? 'dialog-description' : undefined}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={isLoading ? undefined : onCancel}
        aria-hidden="true"
      />

      {/* Dialog panel */}
      <div
        ref={dialogRef}
        className={cn(
          'relative z-10 w-full max-w-md bg-white rounded-2xl shadow-2xl',
          'animate-in fade-in-0 zoom-in-95 duration-200'
        )}
      >
        {/* Header */}
        <div className="flex items-start justify-between p-6 pb-0">
          <div className="flex items-start gap-4">
            {/* Icon */}
            <div className={cn('flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center', styles.icon)}>
              <AlertTriangle size={20} aria-hidden="true" />
            </div>

            {/* Title */}
            <div>
              <h2
                id="dialog-title"
                className="text-base font-bold text-slate-900 leading-snug"
              >
                {title}
              </h2>
            </div>
          </div>

          {/* Close button */}
          <button
            type="button"
            onClick={onCancel}
            disabled={isLoading}
            className="ml-4 flex-shrink-0 text-slate-400 hover:text-slate-600 transition-colors disabled:opacity-40"
            aria-label="Dialoog sluiten"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        {description && (
          <div className="px-6 pt-3 pl-20">
            <p id="dialog-description" className="text-sm text-slate-600 leading-relaxed">
              {description}
            </p>
          </div>
        )}

        {/* Actions */}
        <div className="flex items-center justify-end gap-3 p-6 pt-5">
          <button
            type="button"
            onClick={onCancel}
            disabled={isLoading}
            className={cn(
              'px-4 py-2 text-sm font-medium rounded-lg border border-slate-300',
              'text-slate-700 bg-white hover:bg-slate-50',
              'focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2',
              'transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed'
            )}
          >
            {cancelLabel}
          </button>

          <button
            ref={confirmButtonRef}
            type="button"
            onClick={handleConfirm}
            disabled={isLoading}
            className={cn(
              'px-4 py-2 text-sm font-semibold rounded-lg text-white',
              'focus:outline-none focus:ring-2 focus:ring-offset-2',
              'transition-all duration-150 disabled:opacity-60 disabled:cursor-not-allowed',
              'flex items-center gap-2',
              styles.button
            )}
          >
            {isLoading && <Loader2 size={14} className="animate-spin" aria-hidden="true" />}
            {isLoading ? 'Bezig...' : confirmLabel}
          </button>
        </div>
      </div>
    </div>
  )
}
