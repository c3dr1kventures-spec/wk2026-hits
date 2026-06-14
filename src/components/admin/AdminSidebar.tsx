'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard,
  Music,
  ClipboardList,
  Users,
  Settings,
  BarChart3,
  ShieldCheck,
  LogOut,
} from 'lucide-react'
import { cn } from '@/lib/utils'

const navItems = [
  {
    href: '/admin',
    label: 'Dashboard',
    icon: LayoutDashboard,
    exact: true,
  },
  {
    href: '/admin/songs',
    label: "Nummers",
    icon: Music,
  },
  {
    href: '/admin/submissions',
    label: 'Aanmeldingen',
    icon: ClipboardList,
  },
  {
    href: '/admin/rankings',
    label: 'Rankings',
    icon: BarChart3,
  },
  {
    href: '/admin/users',
    label: 'Gebruikers',
    icon: Users,
  },
  {
    href: '/admin/audit-log',
    label: 'Audit Log',
    icon: ShieldCheck,
  },
  {
    href: '/admin/settings',
    label: 'Instellingen',
    icon: Settings,
  },
]

interface AdminSidebarProps {
  className?: string
}

export default function AdminSidebar({ className }: AdminSidebarProps) {
  const pathname = usePathname()

  function isActive(href: string, exact = false) {
    if (exact) return pathname === href
    return pathname.startsWith(href)
  }

  return (
    <aside
      className={cn(
        'flex flex-col w-64 bg-slate-900 text-slate-300 min-h-screen border-r border-slate-800',
        className
      )}
      aria-label="Admin navigatie"
    >
      {/* Logo */}
      <div className="h-16 flex items-center px-6 border-b border-slate-800 flex-shrink-0">
        <Link href="/admin" className="flex items-center gap-2">
          <span className="text-xl" aria-hidden="true">⚽</span>
          <span className="font-bold text-white">
            WK 2026 <span className="text-orange-400">Admin</span>
          </span>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-4 overflow-y-auto" aria-label="Admin menu">
        <ul className="flex flex-col gap-0.5 px-3">
          {navItems.map((item) => {
            const active = isActive(item.href, item.exact)
            const Icon = item.icon

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150',
                    active
                      ? 'bg-orange-500 text-white'
                      : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                  )}
                  aria-current={active ? 'page' : undefined}
                >
                  <Icon size={17} aria-hidden="true" className="flex-shrink-0" />
                  {item.label}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-slate-800 flex-shrink-0">
        <Link
          href="/"
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-400 hover:bg-slate-800 hover:text-white transition-all duration-150"
        >
          <LogOut size={17} aria-hidden="true" className="flex-shrink-0" />
          Terug naar site
        </Link>
      </div>
    </aside>
  )
}
