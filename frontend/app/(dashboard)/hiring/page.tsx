"use client"
import useSWR from 'swr'

const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000'
const fetcher = (url: string) => fetch(url).then(r => r.json())

export default function HiringPage() {
	const { data, error, isLoading } = useSWR(`${API_BASE}/jobs`, fetcher)
	return (
		<div className="space-y-6">
			<h1 className="text-2xl font-bold">Hiring & Marketplace</h1>
			{isLoading && <p>Loading...</p>}
			{error && <p className="text-red-600">Failed to load jobs</p>}
			<div className="grid grid-cols-1 gap-4 md:grid-cols-2">
				{(data || []).map((job: any) => (
					<div key={job.id} className="rounded-2xl border bg-white p-6 shadow-sm">
						<h3 className="text-lg font-semibold">{job.title}</h3>
						<p className="text-sm text-gray-600">{job.company} • {job.location}</p>
						<p className="mt-2 text-sm text-gray-700 line-clamp-3">{job.description}</p>
						<button className="mt-4 rounded-xl bg-cosmic px-4 py-2 text-white">Apply</button>
					</div>
				))}
			</div>
		</div>
	)
}