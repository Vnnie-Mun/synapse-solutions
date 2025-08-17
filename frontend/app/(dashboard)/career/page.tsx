export default function CareerPage() {
	const cards = [
		{ title: 'Software Engineering', duration: '24–32 wks', level: 'Beginner' },
		{ title: 'Cybersecurity', duration: '24 wks', level: 'Beginner' },
		{ title: 'Mobile & App Dev', duration: '20 wks', level: 'Beginner' },
		{ title: 'Game Development', duration: '24 wks', level: 'Beginner' },
		{ title: 'IoT & Embedded', duration: '24 wks', level: 'Beginner' },
	]
	return (
		<div className="space-y-6">
			<h1 className="text-2xl font-bold">Career & Bootcamps</h1>
			<div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
				{cards.map((c, i) => (
					<div key={i} className="rounded-2xl border bg-white p-6 shadow-sm">
						<h3 className="text-lg font-semibold">{c.title}</h3>
						<p className="mt-2 text-sm text-gray-600">{c.level} • {c.duration}</p>
						<button className="mt-4 rounded-xl bg-cosmic px-4 py-2 text-white">Enroll</button>
					</div>
				))}
			</div>
		</div>
	)
}