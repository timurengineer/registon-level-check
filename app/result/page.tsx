'use client';

import { Button } from '@/components/ui/button';
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from '@/components/ui/card';
import { calculateScore } from '@/lib/questions';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { resetTest } from '@/store/userSlice';
import { CheckCircle2, Trophy } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import { toast } from 'sonner';

export default function ResultPage() {
	const router = useRouter();
	const dispatch = useAppDispatch();
	const {
		firstName,
		lastName,
		phoneNumber,
		finalLevel,
		answers,
		completedLevels,
		socialMediaConnected,
	} = useAppSelector(state => state.user);
	const [isSaving, setIsSaving] = useState(false);
	const [saved, setSaved] = useState(false);
	const [mounted, setMounted] = useState(false);
	const hasSubmitted = useRef(false);

	useEffect(() => {
		setMounted(true);
	}, []);

	useEffect(() => {
		if (mounted && !socialMediaConnected) {
			toast.error('Please connect to social media first');
			router.push('/social');
		}
	}, [mounted, socialMediaConnected, router]);

	const saveResultToGoogleSheets = useCallback(async () => {
		if (!finalLevel || saved || isSaving) return;

		setIsSaving(true);
		try {
			const finalScore = calculateScore(answers[finalLevel] || [], finalLevel);

			const response = await fetch('/api/save-result', {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
				},
				body: JSON.stringify({
					fullName: `${firstName} ${lastName}`,
					phoneNumber,
					finalLevel,
					completedLevels,
					score: finalScore,
				}),
			});

			const responseData = await response.json();

			if (response.ok) {
				setSaved(true);
				localStorage.setItem('test_result_saved', 'true');
				toast.success('Your results have been saved successfully!');
			} else {
				console.error('Failed to save results:', responseData);
				toast.error(
					responseData.error || 'An error occurred while saving results'
				);
			}
		} catch (error) {
			console.error('Error saving result:', error);
			const errorMessage =
				error instanceof Error
					? error.message
					: 'An error occurred while saving results';
			toast.error(errorMessage);
		} finally {
			setIsSaving(false);
		}
	}, [
		finalLevel,
		saved,
		isSaving,
		answers,
		firstName,
		lastName,
		phoneNumber,
		completedLevels,
	]);

	useEffect(() => {
		const resultSaved = localStorage.getItem('test_result_saved');
		if (resultSaved === 'true') {
			setSaved(true);
			return;
		}

		if (finalLevel && !saved && !isSaving && !hasSubmitted.current) {
			hasSubmitted.current = true;
			saveResultToGoogleSheets();
		}
	}, [finalLevel, saved, isSaving, saveResultToGoogleSheets]);

	const handleRestart = () => {
		toast.info('Restarting test...');
		localStorage.removeItem('test_result_saved');
		dispatch(resetTest());
		router.push('/');
	};

	if (!mounted || !finalLevel) {
		return (
			<div className='min-h-screen flex items-center justify-center'>
				<Card>
					<CardHeader>
						<CardTitle>Loading...</CardTitle>
					</CardHeader>
				</Card>
			</div>
		);
	}

	const finalScore = calculateScore(answers[finalLevel] || [], finalLevel);
	const passedCurrentLevel = finalScore >= 75;

	return (
		<div className='min-h-screen flex items-center justify-center bg-blue-50 p-4 sm:p-6 md:p-8'>
			<Card className='w-full max-w-2xl p-6 sm:p-8 md:p-10 bg-white rounded-lg shadow-md'>
				<CardHeader className='text-center p-4 sm:p-6'>
					<div className='flex justify-center mb-4 sm:mb-6'>
						<Trophy className='w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 text-orange-500' />
					</div>
					<CardTitle className='text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800'>
						{passedCurrentLevel
							? `Congratulations, ${firstName} ${lastName}!`
							: `Test completed, ${firstName} ${lastName}`}
					</CardTitle>
					<CardDescription className='text-base sm:text-lg md:text-xl mt-3 sm:mt-4'>
						{passedCurrentLevel
							? 'You successfully completed the test'
							: 'Your current level has been determined'}
					</CardDescription>
				</CardHeader>
				<CardContent className='space-y-5 sm:space-y-6 md:space-y-8 p-4 sm:p-6'>
					<div className='bg-orange-100 rounded-lg p-5 sm:p-6 md:p-8 text-center'>
						<h3 className='text-xl sm:text-2xl md:text-3xl font-semibold mb-2 sm:mb-3'>
							Your Level:
						</h3>
						<p className='text-4xl sm:text-5xl md:text-6xl font-bold text-orange-500 uppercase'>
							{finalLevel}
						</p>
						{!passedCurrentLevel && (
							<p className='text-xs xs:text-sm text-gray-600 mt-1.5 xs:mt-2'></p>
						)}
					</div>
					<div className='space-y-3 sm:space-y-4'>
						<h4 className='font-semibold text-lg sm:text-xl'>Final Results:</h4>
						{completedLevels.map(level => {
							const score = calculateScore(answers[level] || [], level);
							return (
								<div
									key={level}
									className='flex items-center justify-between p-3 sm:p-4 bg-orange-50 rounded-lg'
								>
									<div className='flex items-center gap-3 sm:gap-4'>
										<CheckCircle2 className='w-5 h-5 sm:w-6 sm:h-6 text-green-500' />
										<span className='font-medium capitalize text-base sm:text-lg'>
											{level}
										</span>
									</div>
									<span className='font-semibold text-base sm:text-lg'>
										{score.toFixed(0)}%
									</span>
								</div>
							);
						})}
					</div>
					{isSaving && (
						<div className='text-center text-sm sm:text-base text-gray-600'>
							Saving results...
						</div>
					)}
					{saved && (
						<div className='text-center text-sm sm:text-base text-green-600 font-medium'>
							✓ Results successfully saved
						</div>
					)}
					<div className='flex flex-col sm:flex-row gap-3 sm:gap-4'>
						<Button
							onClick={() => router.push('/review')}
							variant='outline'
							className='flex-1 border-orange-500 text-orange-500 hover:bg-orange-50 text-lg sm:text-xl h-12 sm:h-14 font-semibold'
						>
							Review Answers
						</Button>
						<Button
							onClick={handleRestart}
							className='flex-1 bg-orange-500 text-white hover:bg-orange-600 text-lg sm:text-xl h-12 sm:h-14 font-semibold'
						>
							Restart
						</Button>
					</div>
				</CardContent>
			</Card>
		</div>
	);
}
