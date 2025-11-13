import { loadState, saveState } from '@/lib/localStorage';
import { configureStore } from '@reduxjs/toolkit';
import userReducer from './userSlice';

// Only load state on client side to avoid hydration mismatch
const persistedState = typeof window !== 'undefined' ? loadState() : undefined;

export const store = configureStore({
	reducer: {
		user: userReducer,
	},
	preloadedState: persistedState
		? {
				user: persistedState,
		  }
		: undefined,
});

// Only subscribe to save state on client side
if (typeof window !== 'undefined') {
	store.subscribe(() => {
		const state = store.getState();
		saveState(state.user);
	});
}

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
