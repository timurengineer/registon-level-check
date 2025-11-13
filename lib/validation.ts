import { z } from 'zod';

// Phone number regex for Uzbekistan format
const phoneRegex = /^(\+?998)?[0-9]{9}$/;

export const userInfoSchema = z.object({
	fullName: z
		.string()
		.min(3, "Ism kamida 3 ta belgidan iborat bo'lishi kerak")
		.max(50, 'Ism 50 ta belgidan oshmasligi kerak')
		.regex(
			/^[a-zA-Z\s'-]+$/,
			"Ism faqat harflar, probel, apostrof va defisdan iborat bo'lishi kerak"
		)
		.transform(val => val.trim()),
	phoneNumber: z
		.string()
		.regex(
			phoneRegex,
			"Telefon raqam formati noto'g'ri (masalan: +998901234567)"
		)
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
