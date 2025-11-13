const requiredEnvVars = [
	'GOOGLE_SERVICE_ACCOUNT_EMAIL',
	'GOOGLE_PRIVATE_KEY',
	'GOOGLE_SHEET_ID',
] as const;

export function validateEnv() {
	const missing: string[] = [];

	for (const envVar of requiredEnvVars) {
		if (!process.env[envVar]) {
			missing.push(envVar);
		}
	}

	if (missing.length > 0) {
		console.error('❌ Missing required environment variables:');
		missing.forEach(v => console.error(`  - ${v}`));
		console.error('\nPlease add these to your .env.local file');
		if (process.env.NODE_ENV === 'production') {
			throw new Error('Missing required environment variables');
		}
	} else {
		console.log('✅ All required environment variables are set');
	}
}

if (typeof window === 'undefined') {
	validateEnv();
}
