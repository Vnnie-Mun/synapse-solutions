"use client"
import { useState } from 'react'
import { useAuthStore } from '@/store/authStore'
import { useRouter } from 'next/navigation'

export default function SignupPage() {
	const signup = useAuthStore(s => s.signup)
	const isLoading = useAuthStore(s => s.isLoading)
	const error = useAuthStore(s => s.error)
	const router = useRouter()
	const [name, setName] = useState('Demo User')
	const [email, setEmail] = useState('newuser@example.com')
	const [password, setPassword] = useState('dev')
	const [role, setRole] = useState<'Worker' | 'Employer'>('Worker')
	return (
		<div className="grid min-h-screen place-items-center bg-mist">
			<div className="w-full max-w-md rounded-2xl border bg-white p-6 shadow-sm">
				<h1 className="text-xl font-semibold">Sign up</h1>
				<form className="mt-4 space-y-3" onSubmit={async e => { e.preventDefault(); await signup({ name, email, password, role }); router.push('/career') }}>
					<input className="w-full rounded-xl border px-3 py-2" placeholder="Name" value={name} onChange={e => setName(e.target.value)} />
					<input className="w-full rounded-xl border px-3 py-2" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
					<input type="password" className="w-full rounded-xl border px-3 py-2" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} />
					<select className="w-full rounded-xl border px-3 py-2" value={role} onChange={e => setRole(e.target.value as any)}>
						<option value="Worker">Worker</option>
						<option value="Employer">Employer</option>
					</select>
					<button disabled={isLoading} className="w-full rounded-xl bg-cosmic px-4 py-2 text-white">{isLoading ? 'Creating…' : 'Create account'}</button>
					{error && <p className="text-sm text-red-600">{error}</p>}
				</form>
			</div>
		</div>
	)
}