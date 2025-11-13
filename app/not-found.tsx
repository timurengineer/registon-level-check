'use client';

import { Button } from '@/components/ui/button';
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from '@/components/ui/card';

export default function NotFound() {
	return (
		<div className='min-h-screen flex items-center justify-center bg-blue-50 p-4'>
			<Card className='w-full max-w-md text-center'>
				<CardHeader>
					<CardTitle className='text-4xl font-bold text-orange-500'>
						404
					</CardTitle>
					<CardDescription className='text-lg'>Page Not Found</CardDescription>
				</CardHeader>
				<CardContent>
					<p className='text-gray-600 mb-6'>
						Sorry, the page you are looking for does not exist.
					</p>
					<Button
						onClick={() => (window.location.href = '/')}
						className='bg-orange-500 hover:bg-orange-600'
					>
						Return to Home Page
					</Button>
				</CardContent>
			</Card>
		</div>
	);
}
