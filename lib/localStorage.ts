import { Level } from './questions';

const STORAGE_KEY = 'registon_test_state';

export interface PersistedState {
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

export const loadState = (): PersistedState | undefined => {
	try {
		if (typeof window === 'undefined') {
			return undefined;
		}

		const serializedState = localStorage.getItem(STORAGE_KEY);
		if (serializedState === null) {
			return undefined;
		}

		const state = JSON.parse(serializedState);

		if (state.fullName && !state.firstName) {
			const nameParts = state.fullName.split(' ');
			state.firstName = nameParts[0] || '';
			state.lastName = nameParts.slice(1).join(' ') || '';
			delete state.fullName;
		}

		if (state.socialMediaConnected === undefined) {
			state.socialMediaConnected = false;
		}

		return state;
	} catch (err) {
		console.error('Error loading state from localStorage:', err);
		return undefined;
	}
};

export const saveState = (state: PersistedState): void => {
	try {
		if (typeof window === 'undefined') {
			return;
		}

		const serializedState = JSON.stringify(state);
		localStorage.setItem(STORAGE_KEY, serializedState);
	} catch (err) {
		console.error('Error saving state to localStorage:', err);
	}
};

export const clearState = (): void => {
	try {
		if (typeof window === 'undefined') {
			return;
		}

		localStorage.removeItem(STORAGE_KEY);
	} catch (err) {
		console.error('Error clearing state from localStorage:', err);
	}
};
