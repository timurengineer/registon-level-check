import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

export function TestSkeleton() {
	return (
		<div className='min-h-screen flex items-center justify-center bg-blue-50 p-4 sm:p-8'>
			<Card className='w-full max-w-2xl p-6 sm:p-8 bg-white rounded-lg shadow-md'>
				<CardHeader>
					<div className='flex justify-between items-center mb-4'>
						<Skeleton className='h-5 w-24' />
						<Skeleton className='h-5 w-32' />
					</div>
					<Skeleton className='h-8 w-full mb-4' />
					<Skeleton className='h-2 w-full rounded-full' />
				</CardHeader>
				<CardContent className='space-y-4 mt-6'>
					{[1, 2, 3, 4].map(i => (
						<div
							key={i}
							className='flex items-center space-x-3 border-2 rounded-lg p-4'
						>
							<Skeleton className='h-5 w-5 rounded-full' />
							<Skeleton className='h-5 flex-1' />
						</div>
					))}
					<Skeleton className='h-12 w-full rounded-md mt-6' />
				</CardContent>
			</Card>
		</div>
	);
}
