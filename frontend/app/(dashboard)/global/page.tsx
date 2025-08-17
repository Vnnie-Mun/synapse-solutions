export default function GlobalPage() {
	const partners = [
		{ name: 'Google AI', category: 'AI/ML' },
		{ name: 'NVIDIA', category: 'AI/ML' },
		{ name: 'ConsenSys', category: 'Blockchain' },
	]
	return (
		<div className="space-y-6">
			<h1 className="text-2xl font-bold">Global Expansion & Partnerships</h1>
			<div className="grid grid-cols-1 gap-4 md:grid-cols-3">
				{partners.map((p, i) => (
					<div key={i} className="rounded-2xl border bg-white p-6 shadow-sm">
						<h3 className="text-lg font-semibold">{p.name}</h3>
						<p className="text-sm text-gray-600">{p.category}</p>
					</div>
				))}
			</div>
		</div>
	)
}