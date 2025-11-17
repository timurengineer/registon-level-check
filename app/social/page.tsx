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
		<div className='min-h-screen flex items-center justify-center bg-blue-50 p-2 xs:p-3 sm:p-4 md:p-8'>
			<Card className='w-full max-w-2xl p-3 xs:p-4 sm:p-6 md:p-8 bg-white rounded-lg shadow-md'>
				<CardHeader className='text-center p-3 xs:p-4 sm:p-6'>
					<CardTitle className='text-lg xs:text-xl sm:text-2xl md:text-3xl font-bold text-gray-800 mb-2'>
						One More Step, {firstName} {lastName}!
					</CardTitle>
					<p className='text-xs xs:text-sm sm:text-base text-gray-600'>
						Connect with us on social media to see your test results
					</p>
				</CardHeader>
				<CardContent className='space-y-4 xs:space-y-6 p-3 xs:p-4 sm:p-6'>
					<div className='bg-orange-50 border border-orange-200 rounded-lg p-3 xs:p-4'>
						<p className='text-xs xs:text-sm text-center text-gray-700'>
							Choose one platform to follow us and unlock your results
						</p>
					</div>

					<div className='grid grid-cols-1 sm:grid-cols-2 gap-3 xs:gap-4'>
						<button
							onClick={() => handleConnect('telegram')}
							disabled={isConnecting}
							className={`flex flex-col items-center justify-center gap-3 xs:gap-4 p-4 xs:p-6 bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-lg hover:from-blue-600 hover:to-blue-700 transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none ${
								selectedPlatform === 'telegram' ? 'ring-4 ring-blue-300' : ''
							}`}
						>
							<Send className='w-12 h-12 xs:w-16 xs:h-16' />
							<div className='text-center'>
								<h3 className='text-base xs:text-lg sm:text-xl font-bold mb-1'>
									Telegram
								</h3>
								<p className='text-xs xs:text-sm opacity-90'>
									Join our Telegram channel
								</p>
							</div>
						</button>

						<button
							onClick={() => handleConnect('instagram')}
							disabled={isConnecting}
							className={`flex flex-col items-center justify-center gap-3 xs:gap-4 p-4 xs:p-6 bg-gradient-to-br from-pink-500 via-purple-500 to-indigo-500 text-white rounded-lg hover:from-pink-600 hover:via-purple-600 hover:to-indigo-600 transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none ${
								selectedPlatform === 'instagram' ? 'ring-4 ring-pink-300' : ''
							}`}
						>
							<Instagram className='w-12 h-12 xs:w-16 xs:h-16' />
							<div className='text-center'>
								<h3 className='text-base xs:text-lg sm:text-xl font-bold mb-1'>
									Instagram
								</h3>
								<p className='text-xs xs:text-sm opacity-90'>
									Follow us on Instagram
								</p>
							</div>
						</button>
					</div>

					{isConnecting && (
						<div className='text-center space-y-2'>
							<div className='animate-pulse text-orange-500 font-semibold text-sm xs:text-base'>
								Opening {selectedPlatform}... Please follow and return
							</div>
							<div className='text-xs xs:text-sm text-gray-600'>
								You will be redirected automatically
							</div>
						</div>
					)}

					<div className='border-t pt-3 xs:pt-4'>
						<p className='text-center text-xs text-gray-500'>
							By connecting, you&#39;ll get access to exclusive English learning
							content and updates
						</p>
					</div>
				</CardContent>
			</Card>
		</div>
	);
}
