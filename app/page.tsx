'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { validateUserInfo } from '@/lib/validation';
import { useAppDispatch } from '@/store/hooks';
import { setUserInfo } from '@/store/userSlice';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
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

	useEffect(() => {
		if (!phoneNumber) {
			setPhoneNumber('+998');
		}
	}, []);

	const handlePhoneNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		let value = e.target.value;
		if (!value.startsWith('+998')) {
			value = '+998' + value.replace(/^\+998/, '');
		}
		setPhoneNumber(value);
		if (errors.phoneNumber) {
			setErrors({ ...errors, phoneNumber: undefined });
		}
	};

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
		<div className='min-h-screen flex items-center justify-center bg-blue-50 p-4 sm:p-6 md:p-8'>
			<div className='w-full max-w-md p-6 sm:p-8 md:p-10 bg-white rounded-lg shadow-md'>
				<div className='flex flex-col items-center mb-6 sm:mb-8'>
					<h2 className='text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 text-center'>
						Welcome
					</h2>
					<p className='text-base sm:text-lg md:text-xl text-gray-600 text-center mt-2'>
						Enter your first name, last name and phone number
					</p>
				</div>
				<form onSubmit={handleSubmit} className='space-y-5 sm:space-y-6'>
					<div className='space-y-2'>
						<Label
							htmlFor='firstName'
							className='text-base sm:text-lg font-medium'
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
							className={`text-base sm:text-lg focus:ring-orange-300 focus:border-orange-300 h-12 sm:h-14 ${
								errors.firstName ? 'border-red-500' : ''
							}`}
						/>
						{errors.firstName && (
							<p className='text-sm text-red-500 mt-1'>{errors.firstName}</p>
						)}
					</div>
					<div className='space-y-2'>
						<Label
							htmlFor='lastName'
							className='text-base sm:text-lg font-medium'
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
							className={`text-base sm:text-lg focus:ring-orange-300 focus:border-orange-300 h-12 sm:h-14 ${
								errors.lastName ? 'border-red-500' : ''
							}`}
						/>
						{errors.lastName && (
							<p className='text-sm text-red-500 mt-1'>{errors.lastName}</p>
						)}
					</div>
					<div className='space-y-2'>
						<Label
							htmlFor='phoneNumber'
							className='text-base sm:text-lg font-medium'
						>
							Phone Number
						</Label>
						<Input
							id='phoneNumber'
							type='tel'
							placeholder='+998901234567'
							value={phoneNumber}
							onChange={handlePhoneNumberChange}
							required
							className={`text-base sm:text-lg focus:ring-orange-300 focus:border-orange-300 h-12 sm:h-14 ${
								errors.phoneNumber ? 'border-red-500' : ''
							}`}
						/>
						{errors.phoneNumber && (
							<p className='text-sm text-red-500 mt-1'>{errors.phoneNumber}</p>
						)}
					</div>
					<Button
						type='submit'
						className='w-full bg-orange-500 text-white hover:bg-orange-600 text-lg sm:text-xl h-12 sm:h-14 font-semibold'
					>
						Start Test
					</Button>
				</form>
			</div>
		</div>
	);
}
