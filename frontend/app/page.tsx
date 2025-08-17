import Link from 'next/link'
import { motion } from 'framer-motion'

export default function HomePage() {
	return (
		<main className="min-h-screen">
			<section className="relative overflow-hidden bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-cosmic via-ink to-cosmic text-white">
				<div className="mx-auto max-w-6xl px-6 py-24 text-center">
					<motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-4xl font-bold md:text-6xl">
						Innovators of Honour
					</motion.h1>
					<motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="mt-4 text-lg md:text-xl text-gray-200">
						Learn, build, and get hired in a faith-driven tech community.
					</motion.p>
					<div className="mt-8 flex flex-wrap items-center justify-center gap-3">
						<Link href="/career" className="rounded-2xl bg-aurum px-5 py-3 font-semibold text-ink shadow-soft hover:opacity-90">Explore Career</Link>
						<Link href="/hiring" className="rounded-2xl border border-white/30 px-5 py-3 font-semibold hover:bg-white/10">Find Talent</Link>
						<Link href="/events" className="rounded-2xl border border-white/30 px-5 py-3 font-semibold hover:bg-white/10">Events</Link>
						<Link href="/startups" className="rounded-2xl border border-white/30 px-5 py-3 font-semibold hover:bg-white/10">Startups</Link>
						<Link href="/global" className="rounded-2xl border border-white/30 px-5 py-3 font-semibold hover:bg-white/10">Global</Link>
					</div>
				</div>
			</section>
			<section className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-6 py-12 md:grid-cols-3">
				{['Career & Bootcamps', 'Hiring & Marketplace', 'Events & Fellowships'].map((title, idx) => (
					<div key={idx} className="rounded-2xl bg-white p-6 shadow-soft">
						<h3 className="text-xl font-semibold">{title}</h3>
						<p className="mt-2 text-sm text-gray-600">Discover curated paths, opportunities, and community.</p>
					</div>
				))}
			</section>
		</main>
	)
}