export default function StartupsPage() {
	const featured = [
		{ name: 'Gaya Onchain', summary: 'Onchain developer tools', stage: 'Seed' },
		{ name: 'AI Nexus', summary: 'AI training platform', stage: 'MVP' },
	]
	return (
		<div className="space-y-6">
			<h1 className="text-2xl font-bold">Startups & Public Launches</h1>
			<div className="grid grid-cols-1 gap-4 md:grid-cols-2">
				{featured.map((s, i) => (
					<div key={i} className="rounded-2xl border bg-white p-6 shadow-sm">
						<h3 className="text-lg font-semibold">{s.name}</h3>
						<p className="text-sm text-gray-600">{s.summary}</p>
						<span className="mt-2 inline-block rounded-full bg-aurum/20 px-3 py-1 text-xs font-medium">{s.stage}</span>
					</div>
				))}
			</div>
			<button className="rounded-xl bg-cosmic px-4 py-2 text-white">Submit your startup</button>
		</div>
	)
}