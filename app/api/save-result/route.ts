import '@/lib/env';
import { google } from 'googleapis';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
	try {
		const body = await request.json();
		const { fullName, phoneNumber, finalLevel, completedLevels, score } = body;

		const auth = new google.auth.GoogleAuth({
			credentials: {
				client_email: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
				private_key: process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
			},
			scopes: ['https://www.googleapis.com/auth/spreadsheets'],
		});

		const sheets = google.sheets({ version: 'v4', auth });
		const spreadsheetId = process.env.GOOGLE_SHEET_ID;

		const now = new Date();

		const uzbekistanTime = new Date(
			now.toLocaleString('en-US', { timeZone: 'Asia/Tashkent' })
		);

		const currentDate = `${uzbekistanTime
			.getDate()
			.toString()
			.padStart(2, '0')}.${(uzbekistanTime.getMonth() + 1)
			.toString()
			.padStart(2, '0')}.${uzbekistanTime.getFullYear()}`;

		const currentTime = `${uzbekistanTime
			.getHours()
			.toString()
			.padStart(2, '0')}:${uzbekistanTime
			.getMinutes()
			.toString()
			.padStart(2, '0')}`;

		const dateTime = `${currentDate} ${currentTime}`;

		const finalLevelWithScore = `${finalLevel.toUpperCase()} (${Math.round(
			typeof score === 'number' ? score : 0
		)}%)`;

		const values = [[dateTime, fullName, phoneNumber, finalLevelWithScore]];

		await sheets.spreadsheets.values.append({
			spreadsheetId,
			range: 'A1',
			valueInputOption: 'RAW',
			insertDataOption: 'INSERT_ROWS',
			requestBody: {
				values,
			},
		});

		return NextResponse.json({
			success: true,
			message: 'Data saved successfully',
		});
	} catch (error) {
		console.error('Error saving to Google Sheets:', error);
		return NextResponse.json(
			{ success: false, error: 'Failed to save data' },
			{ status: 500 }
		);
	}
}
