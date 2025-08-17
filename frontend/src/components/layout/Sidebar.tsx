"use client"
import Link from 'next/link'
import { GraduationCap, Briefcase, Video, Rocket, Globe } from 'lucide-react'
import { usePathname } from 'next/navigation'

const NAV = [
	{ href: '/career', label: 'Career', icon: GraduationCap },
	{ href: '/hiring', label: 'Hiring', icon: Briefcase },
	{ href: '/events', label: 'Events', icon: Video },
	{ href: '/startups', label: 'Startups', icon: Rocket },
	{ href: '/global', label: 'Global', icon: Globe },
]

export function Sidebar() {
	const pathname = usePathname()
	return (
		<aside className="hidden md:flex md:w-64 md:flex-col border-r bg-white">
			<div className="p-6 text-2xl font-bold">IoH</div>
			<nav className="flex-1 space-y-1 p-2">
				{NAV.map(({ href, label, icon: Icon }) => {
					const active = pathname.startsWith(href)
					return (
						<Link key={href} href={href} className={`flex items-center gap-3 rounded-xl px-3 py-2 text-sm ${active ? 'bg-aurum/20 text-ink' : 'hover:bg-gray-100'}`}>
							<Icon className="h-4 w-4" />
							<span>{label}</span>
						</Link>
					)
				})}
			</nav>
		</aside>
	)
}