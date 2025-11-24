'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { setSocialMediaConnected } from '@/store/userSlice';
import { Instagram, Send } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';

export default function SocialMediaPage() {
	const router = useRouter();
	const dispatch = useAppDispatch();
	const { firstName, lastName, finalLevel } = useAppSelector(
		state => state.user
	);
	const [selectedPlatform, setSelectedPlatform] = useState<
		'telegram' | 'instagram' | null
	>(null);
	const [isConnecting, setIsConnecting] = useState(false);

	useEffect(() => {
		if (!finalLevel) {
			router.push('/');
		}
	}, [finalLevel, router]);

	useEffect(() => {
		localStorage.removeItem('testResults');
	}, []);

	const handleConnect = (platform: 'telegram' | 'instagram') => {
		setSelectedPlatform(platform);
		setIsConnecting(true);

		const url =
			platform === 'telegram'
				? 'https://t.me/registan_buxoro'
				: 'https://www.instagram.com/registan.bukhara';

		window.open(url, '_blank');

		toast.info('Please follow our page and return to this tab', {
			duration: 5000,
		});

		setTimeout(() => {
			dispatch(setSocialMediaConnected());
			toast.success('Thank you for connecting!');
			setTimeout(() => {
				router.push('/result');
			}, 1000);
		}, 5000);
	};

	if (!finalLevel) {
		return null;
	}

	return (
		<div className='min-h-screen flex items-center justify-center bg-blue-50 p-4 sm:p-6 md:p-8'>
			<Card className='w-full max-w-2xl p-6 sm:p-8 md:p-10 bg-white rounded-lg shadow-md'>
				<CardHeader className='text-center p-4 sm:p-6'>
					<CardTitle className='text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-3'>
						One More Step, {firstName} {lastName}!
					</CardTitle>
					<p className='text-base sm:text-lg md:text-xl text-gray-600'>
						Connect with us on social media to see your test results
					</p>
					<p className='text-base sm:text-lg md:text-xl text-red-500 mt-2'>
						Test natijasini ko&#39;rish uchun bizning ijtimoiy tarmoqlarimizga
						obuna bo&#39;ling
					</p>
				</CardHeader>
				<CardContent className='space-y-6 sm:space-y-8 p-4 sm:p-6'>
					<div className='bg-orange-50 border border-orange-200 rounded-lg p-4 sm:p-5'>
						<p className='text-base sm:text-lg text-center text-gray-700'>
							Choose one platform to follow us and unlock your results
						</p>
					</div>

					<div className='grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5'>
						<button
							onClick={() => handleConnect('telegram')}
							disabled={isConnecting}
							className={`flex flex-col items-center justify-center gap-4 sm:gap-5 p-6 sm:p-8 bg-linear-to-br from-blue-500 to-blue-600 text-white rounded-lg hover:from-blue-600 hover:to-blue-700 transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none ${
								selectedPlatform === 'telegram' ? 'ring-4 ring-blue-300' : ''
							}`}
						>
							<Send className='w-16 h-16 sm:w-20 sm:h-20' />
							<div className='text-center'>
								<h3 className='text-xl sm:text-2xl font-bold mb-1'>Telegram</h3>
								<p className='text-sm sm:text-base opacity-90'>
									Join our Telegram channel
								</p>
							</div>
						</button>

						<button
							onClick={() => handleConnect('instagram')}
							disabled={isConnecting}
							className={`flex flex-col items-center justify-center gap-4 sm:gap-5 p-6 sm:p-8 bg-linear-to-br from-pink-500 via-purple-500 to-indigo-500 text-white rounded-lg hover:from-pink-600 hover:via-purple-600 hover:to-indigo-600 transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none ${
								selectedPlatform === 'instagram' ? 'ring-4 ring-pink-300' : ''
							}`}
						>
							<Instagram className='w-16 h-16 sm:w-20 sm:h-20' />
							<div className='text-center'>
								<h3 className='text-xl sm:text-2xl font-bold mb-1'>
									Instagram
								</h3>
								<p className='text-sm sm:text-base opacity-90'>
									Follow us on Instagram
								</p>
							</div>
						</button>
					</div>

					{isConnecting && (
						<div className='text-center space-y-2'>
							<div className='animate-pulse text-orange-500 font-semibold text-base sm:text-lg'>
								Opening {selectedPlatform}... Please follow and return
							</div>
							<div className='text-sm sm:text-base text-gray-600'>
								You will be redirected automatically
							</div>
						</div>
					)}

					<div className='border-t pt-4 sm:pt-5'>
						<p className='text-center text-sm sm:text-base text-gray-500'>
							By connecting, you&#39;ll get access to exclusive English learning
							content and updates
						</p>
					</div>
				</CardContent>
			</Card>
		</div>
	);
}
