export type Role = 'Worker' | 'Employer' | 'Admin'

export interface User {
	id: string
	username: string
	name: string
	email: string
	phone?: string
	phoneVerified?: boolean
	role: Role
	photoUrl?: string
	bio?: string
	skills: string[]
	location?: string
	links?: { github?: string; linkedin?: string; twitter?: string }
	enrollments: Enrollment[]
	badges: Badge[]
	xp: number
}

export interface Badge { id: string; name: string; icon?: string; awardedAt?: string }

export interface Enrollment {
	id: string
	roadmapId: string
	modules: ModuleProgress[]
	completed: boolean
	certificateUrl?: string
}

export interface Roadmap {
	id: string
	title: string
	level: 'Beginner' | 'Advanced'
	durationWeeks: number
	prerequisites: string[]
	keyTopics: string[]
	resources: string[]
	projects: string[]
	modules: Module[]
}

export interface Module { id: string; title: string; durationHours: number }

export interface ModuleProgress { moduleId: string; complete: boolean; completedAt?: string }

export interface Job {
	id: string
	title: string
	company: string
	location: string
	salaryRange?: [number, number]
	budgetType: 'Salary' | 'Hourly' | 'Fixed'
	skills: string[]
	description: string
	aiParsed?: AIJobAnalysis
	status: 'Open' | 'Closed'
}

export interface Application {
	id: string; jobId: string; userId: string;
	status: 'Applied' | 'Interview' | 'Offer' | 'Hired' | 'Rejected';
	createdAt: string;
}

export interface AIJobAnalysis {
	category: string;
	skills: string[];
	requirements: string[];
	seniority: 'Junior' | 'Mid' | 'Senior';
	location?: string;
}

export interface Wallet { userId: string; balance: number; currency: 'KES' | 'USD'; history: WalletTxn[] }

export interface WalletTxn { id: string; type: 'Fund' | 'Disburse' | 'Payout'; amount: number; createdAt: string; note?: string }

export interface Startup { id: string; name: string; summary: string; founders: string[]; stage: 'Idea' | 'MVP' | 'Seed' | 'Growth'; featured?: boolean }

export interface EventItem { id: string; type: 'Webinar' | 'Workshop' | 'Fellowship'; title: string; date: string; location?: string; youtubeId?: string; materials?: string[]; registeredUserIds: string[] }