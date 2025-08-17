"use client"
import useSWR from 'swr'

const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000'
const fetcher = (url: string) => fetch(url).then(r => r.json())

export default function EventsPage() {
	const { data, error, isLoading } = useSWR(`${API_BASE}/events`, fetcher)
	return (
		<div className="space-y-6">
			<h1 className="text-2xl font-bold">Webinars, Workshops & Fellowships</h1>
			{isLoading && <p>Loading...</p>}
			{error && <p className="text-red-600">Failed to load events</p>}
			<div className="grid grid-cols-1 gap-4 md:grid-cols-2">
				{(data || []).map((ev: any) => (
					<div key={ev.id} className="rounded-2xl border bg-white p-6 shadow-sm">
						<h3 className="text-lg font-semibold">{ev.title}</h3>
						<p className="text-sm text-gray-600">{ev.type} • {ev.date}</p>
						{ev.youtubeId && (
							<div className="mt-3 aspect-video w-full overflow-hidden rounded-xl">
								<iframe className="h-full w-full" src={`https://www.youtube.com/embed/${ev.youtubeId}`} allowFullScreen />
							</div>
						)}
						<button className="mt-4 rounded-xl bg-cosmic px-4 py-2 text-white">Register</button>
					</div>
				))}
			</div>
		</div>
	)
}