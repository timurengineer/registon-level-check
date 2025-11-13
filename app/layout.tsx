import { Navbar } from '@/components/ui/navbar';
import { Toaster } from '@/components/ui/toaster';
import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Providers } from './providers';

const inter = Inter({
	subsets: ['latin'],
	display: 'swap',
	variable: '--font-inter',
});

export const viewport: Viewport = {
	width: 'device-width',
	initialScale: 1,
	maximumScale: 5,
	themeColor: '#f97316',
};

export const metadata: Metadata = {
	metadataBase: new URL('https://registon-level-check.vercel.app'),
	title: {
		default: 'English Level Test - Registon LC',
		template: '%s | Registon LC',
	},
	description:
		'Test your English language proficiency level with Registon Language Center. Free online English level assessment covering Beginner to Intermediate levels.',
	keywords: [
		'English test',
		'English level',
		'proficiency test',
		'Registon',
		'language test',
		'English assessment',
		'free English test',
	],
	authors: [{ name: 'Registon LC' }],
	creator: 'Registon LC',
	publisher: 'Registon LC',
	robots: {
		index: true,
		follow: true,
		googleBot: {
			index: true,
			follow: true,
			'max-video-preview': -1,
			'max-image-preview': 'large',
			'max-snippet': -1,
		},
	},
	openGraph: {
		type: 'website',
		locale: 'en_US',
		url: 'https://registon-level-check.vercel.app',
		title: 'English Level Test - Registon LC',
		description:
			'Test your English language proficiency level. Free online assessment.',
		siteName: 'Registon English Test',
		images: [
			{
				url: '/registon-icon.png',
				width: 1200,
				height: 630,
				alt: 'Registon Language Center',
			},
		],
	},
	twitter: {
		card: 'summary_large_image',
		title: 'English Level Test - Registon LC',
		description:
			'Test your English language proficiency level. Free online assessment.',
		images: ['/registon-icon.png'],
	},
	manifest: '/manifest.json',
	icons: {
		icon: '/registon-icon.png',
		apple: '/registon-icon.png',
	},
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang='en' className={inter.variable}>
			<body className='min-h-screen bg-background font-sans antialiased'>
				<Providers>
					<Navbar />
					{children}
					<Toaster />
				</Providers>
			</body>
		</html>
	);
}
