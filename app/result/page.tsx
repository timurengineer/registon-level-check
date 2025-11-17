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
import { CheckCircle2, Instagram, Send, Trophy } from 'lucide-react';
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
	} = useAppSelector(state => state.user);
	const [isSaving, setIsSaving] = useState(false);
	const [saved, setSaved] = useState(false);
	const [mounted, setMounted] = useState(false);
	const hasSubmitted = useRef(false);

	useEffect(() => {
		setMounted(true);
	}, []);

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
		<div className='min-h-screen flex items-center justify-center bg-blue-50 p-2 xs:p-3 sm:p-4 md:p-8'>
			<Card className='w-full max-w-2xl p-3 xs:p-4 sm:p-6 md:p-8 bg-white rounded-lg shadow-md'>
				<CardHeader className='text-center p-3 xs:p-4 sm:p-6'>
					<div className='flex justify-center mb-3 xs:mb-4'>
						<Trophy className='w-12 h-12 xs:w-16 xs:h-16 sm:w-20 sm:h-20 text-orange-500' />
					</div>
					<CardTitle className='text-lg xs:text-xl sm:text-2xl md:text-3xl font-bold text-gray-800'>
						{passedCurrentLevel
							? `Congratulations, ${firstName} ${lastName}!`
							: `Test completed, ${firstName} ${lastName}`}
					</CardTitle>
					<CardDescription className='text-xs xs:text-sm sm:text-base md:text-lg mt-1.5 xs:mt-2'>
						{passedCurrentLevel
							? 'You successfully completed the test'
							: 'Your current level has been determined'}
					</CardDescription>
				</CardHeader>
				<CardContent className='space-y-3 xs:space-y-4 sm:space-y-6 p-3 xs:p-4 sm:p-6'>
					<div className='bg-orange-100 rounded-lg p-3 xs:p-4 sm:p-6 text-center'>
						<h3 className='text-base xs:text-lg sm:text-xl md:text-2xl font-semibold mb-1.5 xs:mb-2'>
							Your Level:
						</h3>
						<p className='text-2xl xs:text-3xl sm:text-4xl font-bold text-orange-500 uppercase'>
							{finalLevel}
						</p>
						{!passedCurrentLevel && (
							<p className='text-xs xs:text-sm text-gray-600 mt-1.5 xs:mt-2'></p>
						)}
					</div>
					<div className='space-y-2 xs:space-y-3'>
						<h4 className='font-semibold text-sm xs:text-base sm:text-lg'>
							Final Results:
						</h4>
						{completedLevels.map(level => {
							const score = calculateScore(answers[level] || [], level);
							return (
								<div
									key={level}
									className='flex items-center justify-between p-2 xs:p-2.5 sm:p-3 bg-orange-50 rounded-lg'
								>
									<div className='flex items-center gap-2 xs:gap-3'>
										<CheckCircle2 className='w-4 h-4 xs:w-5 xs:h-5 text-green-500' />
										<span className='font-medium capitalize text-xs xs:text-sm sm:text-base'>
											{level}
										</span>
									</div>
									<span className='font-semibold text-xs xs:text-sm sm:text-base'>
										{score.toFixed(0)}%
									</span>
								</div>
							);
						})}
					</div>
					{isSaving && (
						<div className='text-center text-xs xs:text-sm text-gray-600'>
							Saving results...
						</div>
					)}
					{saved && (
						<div className='text-center text-xs xs:text-sm text-green-600 font-medium'>
							✓ Results successfully saved
						</div>
					)}
					<div className='border-t pt-3 xs:pt-4 mt-3 xs:mt-4'>
						<p className='text-center text-xs xs:text-sm text-gray-600 mb-2 xs:mb-3'>
							Follow us on social media:
						</p>
						<div className='flex flex-col xs:flex-row justify-center gap-2 xs:gap-3 sm:gap-4'>
							<a
								href='https://t.me/registan_buxoro'
								target='_blank'
								rel='noopener noreferrer'
								className='flex items-center justify-center gap-1.5 xs:gap-2 px-3 xs:px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors'
							>
								<Send className='w-4 h-4 xs:w-5 xs:h-5' />
								<span className='font-medium text-xs xs:text-sm sm:text-base'>
									Telegram
								</span>
							</a>
							<a
								href='https://www.instagram.com/registan.bukhara'
								target='_blank'
								rel='noopener noreferrer'
								className='flex items-center justify-center gap-1.5 xs:gap-2 px-3 xs:px-4 py-2 bg-linear-to-r from-purple-500 to-pink-500 text-white rounded-lg hover:from-purple-600 hover:to-pink-600 transition-colors'
							>
								<Instagram className='w-4 h-4 xs:w-5 xs:h-5' />
								<span className='font-medium text-xs xs:text-sm sm:text-base'>
									Instagram
								</span>
							</a>
						</div>
					</div>
					<div className='flex flex-col xs:flex-row gap-2 xs:gap-3'>
						<Button
							onClick={() => router.push('/review')}
							variant='outline'
							className='flex-1 border-orange-500 text-orange-500 hover:bg-orange-50 text-xs xs:text-sm sm:text-base h-9 xs:h-10 sm:h-11'
						>
							Review Answers
						</Button>
						<Button
							onClick={handleRestart}
							className='flex-1 bg-orange-500 text-white hover:bg-orange-600 text-xs xs:text-sm sm:text-base h-9 xs:h-10 sm:h-11'
						>
							Restart
						</Button>
					</div>
				</CardContent>
			</Card>
		</div>
	);
}
