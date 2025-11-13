'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { TestSkeleton } from '@/components/ui/test-skeleton';
import {
	Level,
	calculateScore,
	getLevelQuestions,
	getNextLevel,
} from '@/lib/questions';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import {
	addAnswer,
	completeLevel,
	setCurrentLevel,
	setFinalLevel,
} from '@/store/userSlice';
import { useRouter } from 'next/navigation';
import { use, useEffect, useMemo, useState } from 'react';
import { toast } from 'sonner';

export default function TestPage({
	params,
}: {
	params: Promise<{ level: Level }>;
}) {
	const router = useRouter();
	const dispatch = useAppDispatch();
	const { answers } = useAppSelector(state => state.user);

	const { level } = use(params);
	const questions = getLevelQuestions(level);
	const currentAnswers = useMemo(() => answers[level] || [], [answers, level]);

	// Calculate initial question index based on existing answers
	const initialQuestion = useMemo(() => {
		if (currentAnswers.length > 0 && currentAnswers.length < questions.length) {
			return currentAnswers.length;
		}
		return 0;
	}, [currentAnswers.length, questions.length]);

	const [currentQuestion, setCurrentQuestion] = useState(initialQuestion);
	const [isLoading, setIsLoading] = useState(false);

	// Calculate initial selected answer based on existing answers
	const initialSelectedAnswer = useMemo(() => {
		if (currentAnswers[currentQuestion] !== undefined) {
			return currentAnswers[currentQuestion];
		}
		return null;
	}, [currentAnswers, currentQuestion]);

	const [selectedAnswer, setSelectedAnswer] = useState<number | null>(
		initialSelectedAnswer
	);

	// Sync selected answer when question changes
	useEffect(() => {
		if (currentAnswers[currentQuestion] !== undefined) {
			setSelectedAnswer(currentAnswers[currentQuestion]);
		} else {
			setSelectedAnswer(null);
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [currentQuestion]);

	const handleAnswerSubmit = async () => {
		if (selectedAnswer === null) {
			toast.error('Please select an answer');
			return;
		}

		setIsLoading(true);

		dispatch(addAnswer({ level, answer: selectedAnswer }));

		if (currentQuestion === questions.length - 1) {
			const updatedAnswers = [...currentAnswers, selectedAnswer];
			const score = calculateScore(updatedAnswers, level);

			dispatch(completeLevel(level));

			if (score >= 75) {
				const nextLevel = getNextLevel(level);
				if (nextLevel) {
					toast.success(
						`Excellent! You completed the ${level} level. Moving to the next level...`
					);
					dispatch(setCurrentLevel(nextLevel));
					setTimeout(() => {
						router.push(`/test/${nextLevel}`);
						setIsLoading(false);
					}, 1500);
					return;
				} else {
					toast.success('Congratulations! You completed all tests!');
				}
			} else {
				toast.info(`Test completed. Your level: ${level.toUpperCase()}`);
			}

			dispatch(setFinalLevel(level));
			setTimeout(() => {
				router.push('/result');
				setIsLoading(false);
			}, 1500);
		} else {
			setCurrentQuestion(currentQuestion + 1);
			setSelectedAnswer(null);
			setIsLoading(false);
		}
	};

	if (!questions || questions.length === 0) {
		return <TestSkeleton />;
	}

	if (currentQuestion >= questions.length) {
		return <TestSkeleton />;
	}

	const question = questions[currentQuestion];

	if (!question) {
		return <TestSkeleton />;
	}

	return (
		<div className='min-h-screen flex items-center justify-center bg-blue-50 p-2 xs:p-3 sm:p-4 md:p-8'>
			<Card className='w-full max-w-2xl p-3 xs:p-4 sm:p-6 md:p-8 bg-white rounded-lg shadow-md'>
				<CardHeader className='p-3 xs:p-4 sm:p-6'>
					<div className='flex justify-between items-center mb-3 xs:mb-4'>
						<span className='text-xs xs:text-sm font-medium text-orange-500'>
							{level.toUpperCase()}
						</span>
						<span className='text-xs xs:text-sm font-medium text-orange-500'>
							Question {currentQuestion + 1} / {questions.length}
						</span>
					</div>
					<CardTitle className='text-base xs:text-lg sm:text-xl md:text-2xl font-bold text-gray-800'>
						{question.question}
					</CardTitle>
					<div className='w-full bg-gray-200 rounded-full h-1.5 xs:h-2 mt-3 xs:mt-4'>
						<div
							className='bg-orange-500 h-1.5 xs:h-2 rounded-full transition-all duration-300'
							style={{
								width: `${((currentQuestion + 1) / questions.length) * 100}%`,
							}}
						/>
					</div>
				</CardHeader>
				<CardContent className='space-y-2.5 xs:space-y-3 sm:space-y-4 p-3 xs:p-4 sm:p-6'>
					<RadioGroup
						value={selectedAnswer !== null ? selectedAnswer.toString() : ''}
						onValueChange={value => setSelectedAnswer(parseInt(value))}
					>
						{question.options.map((option, index) => (
							<div
								key={index}
								className={`flex items-center space-x-2 xs:space-x-3 border-2 rounded-lg p-2.5 xs:p-3 sm:p-4 cursor-pointer transition-colors ${
									selectedAnswer === index
										? 'bg-orange-100 border-orange-500'
										: 'hover:bg-orange-50'
								}`}
								onClick={() => setSelectedAnswer(index)}
							>
								<RadioGroupItem
									value={index.toString()}
									id={`option-${index}`}
									className='checked:bg-orange-500 checked:border-orange-500'
								/>
								<Label
									htmlFor={`option-${index}`}
									className='flex-1 cursor-pointer text-xs xs:text-sm sm:text-base text-gray-800'
								>
									{option}
								</Label>
							</div>
						))}
					</RadioGroup>
					<Button
						onClick={handleAnswerSubmit}
						disabled={selectedAnswer === null || isLoading}
						className='w-full bg-orange-500 text-white hover:bg-orange-600 text-xs xs:text-sm sm:text-base h-9 xs:h-10 sm:h-11'
					>
						{isLoading
							? 'Loading...'
							: currentQuestion === questions.length - 1
							? 'Finish'
							: 'Next'}
					</Button>
				</CardContent>
			</Card>
		</div>
	);
}
