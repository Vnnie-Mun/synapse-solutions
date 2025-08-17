import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Role, User } from '@/lib/types'

interface AuthState {
	token: string | null
	user: User | null
	isLoading: boolean
	error?: string
	login: (email: string, password: string) => Promise<void>
	signup: (payload: { name: string; email: string; password: string; role: Role }) => Promise<void>
	logout: () => void
}

const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000'

export const useAuthStore = create<AuthState>()(persist((set, get) => ({
	token: null,
	user: null,
	isLoading: false,
	async login(email, password) {
		set({ isLoading: true, error: undefined })
		try {
			const res = await fetch(`${API_BASE}/auth/login`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, password }) })
			if (!res.ok) throw new Error('Login failed')
			const data = await res.json()
			set({ token: data.token, user: data.user, isLoading: false })
		} catch (e: any) {
			set({ error: e.message, isLoading: false })
		}
	},
	async signup(payload) {
		set({ isLoading: true, error: undefined })
		try {
			const res = await fetch(`${API_BASE}/auth/signup`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
			if (!res.ok) throw new Error('Signup failed')
			const data = await res.json()
			set({ token: data.token, user: data.user, isLoading: false })
		} catch (e: any) {
			set({ error: e.message, isLoading: false })
		}
	},
	logout() {
		set({ token: null, user: null })
	}
}), { name: 'auth-store' }))