import { clearState } from '@/lib/localStorage';
import { Level } from '@/lib/questions';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface UserState {
	firstName: string;
	lastName: string;
	phoneNumber: string;
	currentLevel: Level | null;
	completedLevels: Level[];
	answers: {
		[key: string]: number[];
	};
	finalLevel: Level | null;
	testStarted: boolean;
	socialMediaConnected: boolean;
}

const initialState: UserState = {
	firstName: '',
	lastName: '',
	phoneNumber: '',
	currentLevel: null,
	completedLevels: [],
	answers: {},
	finalLevel: null,
	testStarted: false,
	socialMediaConnected: false,
};

const userSlice = createSlice({
	name: 'user',
	initialState,
	reducers: {
		setUserInfo: (
			state,
			action: PayloadAction<{
				firstName: string;
				lastName: string;
				phoneNumber: string;
			}>
		) => {
			state.firstName = action.payload.firstName;
			state.lastName = action.payload.lastName;
			state.phoneNumber = action.payload.phoneNumber;
			state.testStarted = true;
		},
		setCurrentLevel: (state, action: PayloadAction<Level>) => {
			state.currentLevel = action.payload;
		},
		addAnswer: (
			state,
			action: PayloadAction<{ level: Level; answer: number }>
		) => {
			const { level, answer } = action.payload;
			if (!state.answers[level]) {
				state.answers[level] = [];
			}
			state.answers[level].push(answer);
		},
		completeLevel: (state, action: PayloadAction<Level>) => {
			if (!state.completedLevels.includes(action.payload)) {
				state.completedLevels.push(action.payload);
			}
		},
		setFinalLevel: (state, action: PayloadAction<Level>) => {
			state.finalLevel = action.payload;
		},
		setSocialMediaConnected: state => {
			state.socialMediaConnected = true;
		},
		resetTest: state => {
			clearState();
			if (typeof window !== 'undefined') {
				localStorage.removeItem('test_result_saved');
			}
			return initialState;
		},
	},
});

export const {
	setUserInfo,
	setCurrentLevel,
	addAnswer,
	completeLevel,
	setFinalLevel,
	setSocialMediaConnected,
	resetTest,
} = userSlice.actions;

export default userSlice.reducer;
