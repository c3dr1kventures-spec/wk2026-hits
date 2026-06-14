import { Bot, Sparkles, Music, HelpCircle } from 'lucide-react'
import { cn, getAIStatusLabel } from '@/lib/utils'
import type { AIStatus } from '@/types'

interface AIStatusBadgeProps {
  status: AIStatus
  size?: 'sm' | 'md'
  showIcon?: boolean
  className?: string
}

const statusStyles: Record<AIStatus, string> = {
  volledig_ai: 'bg-purple-100 text-purple-800 border-purple-300',
  ai_ondersteund: 'bg-indigo-100 text-indigo-800 border-indigo-200',
  geen_ai: 'bg-slate-100 text-slate-600 border-slate-200',
  onbekend: 'bg-transparent text-slate-500 border-slate-300',
}

function AIStatusIcon({ status, size }: { status: AIStatus; size: 'sm' | 'md' }) {
  const iconSize = size === 'sm' ? 10 : 14

  switch (status) {
    case 'volledig_ai':
      return <Bot size={iconSize} aria-hidden="true" />
    case 'ai_ondersteund':
      return <Sparkles size={iconSize} aria-hidden="true" />
    case 'geen_ai':
      return <Music size={iconSize} aria-hidden="true" />
    case 'onbekend':
      return <HelpCircle size={iconSize} aria-hidden="true" />
  }
}

export default function AIStatusBadge({
  status,
  size = 'sm',
  showIcon = true,
  className,
}: AIStatusBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 font-medium border rounded-full',
        size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-3 py-1 text-sm',
        statusStyles[status],
        className
      )}
      title={`AI-status: ${getAIStatusLabel(status)}`}
    >
      {showIcon && <AIStatusIcon status={status} size={size} />}
      {getAIStatusLabel(status)}
    </span>
  )
}
