'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { validateUserInfo } from '@/lib/validation';
import { useAppDispatch } from '@/store/hooks';
import { setUserInfo } from '@/store/userSlice';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { toast } from 'sonner';

export default function HomePage() {
	const [firstName, setFirstName] = useState('');
	const [lastName, setLastName] = useState('');
	const [phoneNumber, setPhoneNumber] = useState('');
	const [errors, setErrors] = useState<{
		firstName?: string;
		lastName?: string;
		phoneNumber?: string;
	}>({});
	const router = useRouter();
	const dispatch = useAppDispatch();

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		setErrors({});

		const result = validateUserInfo({ firstName, lastName, phoneNumber });

		if (!result.success) {
			const fieldErrors: {
				firstName?: string;
				lastName?: string;
				phoneNumber?: string;
			} = {};
			result.error.issues.forEach(err => {
				const field = err.path[0] as 'firstName' | 'lastName' | 'phoneNumber';
				fieldErrors[field] = err.message;
			});
			setErrors(fieldErrors);
			toast.error('Please fill out the form correctly');
			return;
		}

		dispatch(
			setUserInfo({
				firstName: result.data.firstName,
				lastName: result.data.lastName,
				phoneNumber: result.data.phoneNumber,
			})
		);

		toast.success('Information saved! Starting the test...');

		router.push('/test/beginner');
	};

	return (
		<div className='min-h-screen flex items-center justify-center bg-blue-50 p-2 xs:p-3 sm:p-4 md:p-8'>
			<div className='w-full max-w-md p-4 xs:p-5 sm:p-6 md:p-8 bg-white rounded-lg shadow-md'>
				<div className='flex flex-col items-center mb-3 xs:mb-4 sm:mb-6'>
					<h2 className='text-lg xs:text-xl sm:text-2xl font-bold text-gray-800 text-center'>
						Welcome
					</h2>
					<p className='text-xs xs:text-sm sm:text-base text-gray-600 text-center'>
						Enter your first name, last name and phone number
					</p>
				</div>
				<form
					onSubmit={handleSubmit}
					className='space-y-2.5 xs:space-y-3 sm:space-y-4'
				>
					<div className='space-y-1.5 xs:space-y-2'>
						<Label
							htmlFor='firstName'
							className='text-xs xs:text-sm sm:text-base'
						>
							First Name
						</Label>
						<Input
							id='firstName'
							type='text'
							placeholder='Enter your first name'
							value={firstName}
							onChange={e => {
								setFirstName(e.target.value);
								if (errors.firstName)
									setErrors({ ...errors, firstName: undefined });
							}}
							required
							className={`text-xs xs:text-sm sm:text-base focus:ring-orange-300 focus:border-orange-300 h-9 xs:h-10 sm:h-11 ${
								errors.firstName ? 'border-red-500' : ''
							}`}
						/>
						{errors.firstName && (
							<p className='text-xs text-red-500 mt-1'>{errors.firstName}</p>
						)}
					</div>
					<div className='space-y-1.5 xs:space-y-2'>
						<Label
							htmlFor='lastName'
							className='text-xs xs:text-sm sm:text-base'
						>
							Last Name
						</Label>
						<Input
							id='lastName'
							type='text'
							placeholder='Enter your last name'
							value={lastName}
							onChange={e => {
								setLastName(e.target.value);
								if (errors.lastName)
									setErrors({ ...errors, lastName: undefined });
							}}
							required
							className={`text-xs xs:text-sm sm:text-base focus:ring-orange-300 focus:border-orange-300 h-9 xs:h-10 sm:h-11 ${
								errors.lastName ? 'border-red-500' : ''
							}`}
						/>
						{errors.lastName && (
							<p className='text-xs text-red-500 mt-1'>{errors.lastName}</p>
						)}
					</div>
					<div className='space-y-1.5 xs:space-y-2'>
						<Label
							htmlFor='phoneNumber'
							className='text-xs xs:text-sm sm:text-base'
						>
							Phone Number
						</Label>
						<Input
							id='phoneNumber'
							type='tel'
							placeholder='+998 90 123 45 67'
							value={phoneNumber}
							onChange={e => {
								setPhoneNumber(e.target.value);
								if (errors.phoneNumber)
									setErrors({ ...errors, phoneNumber: undefined });
							}}
							required
							className={`text-xs xs:text-sm sm:text-base focus:ring-orange-300 focus:border-orange-300 h-9 xs:h-10 sm:h-11 ${
								errors.phoneNumber ? 'border-red-500' : ''
							}`}
						/>
						{errors.phoneNumber && (
							<p className='text-xs text-red-500 mt-1'>{errors.phoneNumber}</p>
						)}
					</div>
					<Button
						type='submit'
						className='w-full bg-orange-500 text-white hover:bg-orange-600 text-xs xs:text-sm sm:text-base h-9 xs:h-10 sm:h-11'
					>
						Start Test
					</Button>
				</form>
			</div>
		</div>
	);
}
