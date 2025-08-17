import { Sidebar } from '@/components/layout/Sidebar'
import { TopNav } from '@/components/layout/TopNav'

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
	return (
		<div className="min-h-screen bg-mist">
			<TopNav />
			<div className="mx-auto flex max-w-6xl">
				<Sidebar />
				<main className="flex-1 p-4 md:p-6">{children}</main>
			</div>
		</div>
	)
}