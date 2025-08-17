"use client"
import { useState } from 'react'
import { useAuthStore } from '@/store/authStore'
import { useRouter } from 'next/navigation'

export default function LoginPage() {
	const login = useAuthStore(s => s.login)
	const isLoading = useAuthStore(s => s.isLoading)
	const error = useAuthStore(s => s.error)
	const router = useRouter()
	const [email, setEmail] = useState('worker@example.com')
	const [password, setPassword] = useState('dev')
	return (
		<div className="grid min-h-screen place-items-center bg-mist">
			<div className="w-full max-w-md rounded-2xl border bg-white p-6 shadow-sm">
				<h1 className="text-xl font-semibold">Log in</h1>
				<form className="mt-4 space-y-3" onSubmit={async e => { e.preventDefault(); await login(email, password); router.push('/career') }}>
					<input className="w-full rounded-xl border px-3 py-2" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
					<input type="password" className="w-full rounded-xl border px-3 py-2" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} />
					<button disabled={isLoading} className="w-full rounded-xl bg-cosmic px-4 py-2 text-white">{isLoading ? 'Signing in…' : 'Sign in'}</button>
					{error && <p className="text-sm text-red-600">{error}</p>}
				</form>
			</div>
		</div>
	)
}