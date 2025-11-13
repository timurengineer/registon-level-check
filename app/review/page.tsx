'use client';

import { Button } from '@/components/ui/button';
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from '@/components/ui/card';
import { getLevelQuestions, Level } from '@/lib/questions';
import { useAppSelector } from '@/store/hooks';
import { ArrowLeft, BookOpen, CheckCircle2, XCircle } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function ReviewAnswersPage() {
	const router = useRouter();
	const { answers, completedLevels, fullName } = useAppSelector(
		state => state.user
	);
	const [selectedLevel, setSelectedLevel] = useState<Level | null>(
		completedLevels.length > 0 ? completedLevels[0] : null
	);

	if (completedLevels.length === 0) {
		return (
			<div className='min-h-screen flex items-center justify-center bg-blue-50 p-4'>
				<Card className='w-full max-w-md'>
					<CardHeader>
						<CardTitle>No Test Results</CardTitle>
						<CardDescription>
							You haven&apos;t completed any tests yet.
						</CardDescription>
					</CardHeader>
					<CardContent>
						<Button
							onClick={() => router.push('/')}
							className='w-full bg-orange-500 hover:bg-orange-600'
						>
							Start Test
						</Button>
					</CardContent>
				</Card>
			</div>
		);
	}

	const currentLevelAnswers = selectedLevel ? answers[selectedLevel] || [] : [];
	const currentQuestions = selectedLevel
		? getLevelQuestions(selectedLevel)
		: [];

	const correctCount = currentLevelAnswers.filter(
		(answer, index) => answer === currentQuestions[index]?.correctAnswer
	).length;

	const incorrectCount = currentLevelAnswers.filter(
		(answer, index) => answer !== currentQuestions[index]?.correctAnswer
	).length;

	return (
		<div className='min-h-screen bg-blue-50 p-4 sm:p-8'>
			<div className='max-w-4xl mx-auto'>
				{/* Header */}
				<div className='mb-6'>
					<Button
						variant='outline'
						onClick={() => router.push('/result')}
						className='mb-4'
					>
						<ArrowLeft className='w-4 h-4 mr-2' />
						Back to Results
					</Button>
					<Card className='bg-white'>
						<CardHeader>
							<div className='flex items-center gap-3'>
								<BookOpen className='w-8 h-8 text-orange-500' />
								<div>
									<CardTitle className='text-2xl'>
										Review Your Answers
									</CardTitle>
									<CardDescription>
										{fullName} - Check your responses and learn from mistakes
									</CardDescription>
								</div>
							</div>
						</CardHeader>
					</Card>
				</div>

				{/* Level Selector */}
				<Card className='mb-6'>
					<CardHeader>
						<CardTitle className='text-lg'>Select Level</CardTitle>
					</CardHeader>
					<CardContent>
						<div className='flex flex-wrap gap-2'>
							{completedLevels.map(level => (
								<Button
									key={level}
									onClick={() => setSelectedLevel(level)}
									variant={selectedLevel === level ? 'default' : 'outline'}
									className={
										selectedLevel === level
											? 'bg-orange-500 hover:bg-orange-600'
											: ''
									}
								>
									{level.charAt(0).toUpperCase() + level.slice(1)}
								</Button>
							))}
						</div>
					</CardContent>
				</Card>

				{selectedLevel && (
					<Card className='mb-6'>
						<CardContent className='pt-6'>
							<div className='grid grid-cols-3 gap-4 text-center'>
								<div>
									<div className='text-3xl font-bold text-gray-800'>
										{currentQuestions.length}
									</div>
									<div className='text-sm text-gray-600'>Total Questions</div>
								</div>
								<div>
									<div className='text-3xl font-bold text-green-500'>
										{correctCount}
									</div>
									<div className='text-sm text-gray-600'>Correct</div>
								</div>
								<div>
									<div className='text-3xl font-bold text-red-500'>
										{incorrectCount}
									</div>
									<div className='text-sm text-gray-600'>Incorrect</div>
								</div>
							</div>
						</CardContent>
					</Card>
				)}

				{selectedLevel && (
					<div className='space-y-4'>
						{currentQuestions.map((question, index) => {
							const userAnswer = currentLevelAnswers[index];
							const isCorrect = userAnswer === question.correctAnswer;

							return (
								<Card
									key={question.id}
									className={`border-2 ${
										isCorrect
											? 'border-green-200 bg-green-50'
											: 'border-red-200 bg-red-50'
									}`}
								>
									<CardHeader>
										<div className='flex items-start gap-3'>
											{isCorrect ? (
												<CheckCircle2 className='w-6 h-6 text-green-500 shrink-0 mt-1' />
											) : (
												<XCircle className='w-6 h-6 text-red-500 shrink-0 mt-1' />
											)}
											<div className='flex-1'>
												<CardTitle className='text-base font-semibold text-gray-800'>
													Question {index + 1}
												</CardTitle>
												<CardDescription className='text-gray-700 mt-2'>
													{question.question}
												</CardDescription>
											</div>
											<div className='text-sm font-medium text-gray-600'>
												{question.score} pts
											</div>
										</div>
									</CardHeader>
									<CardContent className='space-y-2'>
										{question.options.map((option, optionIndex) => {
											const isUserAnswer = userAnswer === optionIndex;
											const isCorrectAnswer =
												question.correctAnswer === optionIndex;

											return (
												<div
													key={optionIndex}
													className={`p-3 rounded-lg border-2 ${
														isCorrectAnswer
															? 'border-green-500 bg-green-100'
															: isUserAnswer
															? 'border-red-500 bg-red-100'
															: 'border-gray-200 bg-white'
													}`}
												>
													<div className='flex items-center justify-between'>
														<span className='text-sm'>{option}</span>
														<div className='flex gap-2'>
															{isCorrectAnswer && (
																<span className='text-xs bg-green-500 text-white px-2 py-1 rounded'>
																	Correct
																</span>
															)}
															{isUserAnswer && !isCorrect && (
																<span className='text-xs bg-red-500 text-white px-2 py-1 rounded'>
																	Your Answer
																</span>
															)}
														</div>
													</div>
												</div>
											);
										})}

										{!isCorrect && (
											<div className='mt-3 p-3 bg-blue-50 border-l-4 border-blue-500 rounded'>
												<p className='text-sm text-blue-900'>
													<strong>Correct answer:</strong>{' '}
													{question.options[question.correctAnswer]}
												</p>
											</div>
										)}
									</CardContent>
								</Card>
							);
						})}
					</div>
				)}

				<div className='mt-8 flex justify-center'>
					<Button
						onClick={() => router.push('/result')}
						className='bg-orange-500 hover:bg-orange-600'
					>
						Back to Results
					</Button>
				</div>
			</div>
		</div>
	);
}
