import { z } from 'zod';

// Phone number regex for Uzbekistan format
const phoneRegex = /^(\+?998)?[0-9]{9}$/;

export const userInfoSchema = z.object({
	firstName: z
		.string()
		.min(2, 'First name must be at least 2 characters long')
		.max(30, 'First name must not exceed 30 characters')
		.regex(
			/^[a-zA-Z\s'-]+$/,
			'First name must only contain letters, spaces, apostrophes and hyphens'
		)
		.transform(val => val.trim()),
	lastName: z
		.string()
		.min(2, 'Last name must be at least 2 characters long')
		.max(30, 'Last name must not exceed 30 characters')
		.regex(
			/^[a-zA-Z\s'-]+$/,
			'Last name must only contain letters, spaces, apostrophes and hyphens'
		)
		.transform(val => val.trim()),
	phoneNumber: z
		.string()
		.regex(phoneRegex, 'Invalid phone number format (example: +998901234567)')
		.transform(val => {
			let cleaned = val.replace(/\D/g, '');
			if (cleaned.startsWith('998')) {
				cleaned = '+' + cleaned;
			} else if (!cleaned.startsWith('+')) {
				cleaned = '+998' + cleaned;
			}
			return cleaned;
		}),
});

export type UserInfoInput = z.input<typeof userInfoSchema>;
export type UserInfoOutput = z.output<typeof userInfoSchema>;

export const validateUserInfo = (data: UserInfoInput) => {
	return userInfoSchema.safeParse(data);
};
