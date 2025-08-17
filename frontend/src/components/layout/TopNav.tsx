"use client"
import { Languages, Bell } from 'lucide-react'

export function TopNav() {
	return (
		<header className="sticky top-0 z-30 border-b bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60">
			<div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
				<input className="w-full max-w-md rounded-xl border px-3 py-2" placeholder="Search roadmaps, jobs, users" />
				<div className="flex items-center gap-3">
					<button className="rounded-lg p-2 hover:bg-gray-100" aria-label="Notifications"><Bell className="h-5 w-5" /></button>
					<button className="rounded-lg p-2 hover:bg-gray-100" aria-label="Language"><Languages className="h-5 w-5" /></button>
					<div className="h-8 w-8 rounded-full bg-aurum" aria-label="Profile" />
				</div>
			</div>
		</header>
	)
}