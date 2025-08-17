import './globals.css'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
	title: 'Innovators of Honour',
	description: 'Learn, build, and get hired in a faith-driven tech community.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
	return (
		<html lang="en" className="h-full">
			<body className={`${inter.className} bg-mist text-ink min-h-screen`}>{children}</body>
		</html>
	)
}