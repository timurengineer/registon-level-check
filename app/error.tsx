'use client';

import { Button } from '@/components/ui/button';
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from '@/components/ui/card';
import { useEffect } from 'react';

export default function Error({
	error,
	reset,
}: {
	error: Error & { digest?: string };
	reset: () => void;
}) {
	useEffect(() => {
		console.error('Error:', error);
	}, [error]);

	return (
		<div className='min-h-screen flex items-center justify-center bg-blue-50 p-4'>
			<Card className='w-full max-w-md'>
				<CardHeader>
					<CardTitle className='text-red-600'>An Error Occurred</CardTitle>
					<CardDescription>
						Sorry, an unexpected error occurred.
					</CardDescription>
				</CardHeader>
				<CardContent className='space-y-4'>
					<div className='bg-red-50 border border-red-200 rounded-lg p-4'>
						<p className='text-sm text-red-800 font-mono'>
							{error.message || 'Unknown error'}
						</p>
					</div>
					<div className='flex gap-3'>
						<Button
							onClick={() => reset()}
							className='flex-1 bg-orange-500 hover:bg-orange-600'
						>
							Try Again
						</Button>
						<Button
							onClick={() => (window.location.href = '/')}
							variant='outline'
							className='flex-1'
						>
							Home Page
						</Button>
					</div>
				</CardContent>
			</Card>
		</div>
	);
}
