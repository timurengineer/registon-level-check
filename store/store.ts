import { loadState, saveState } from '@/lib/localStorage';
import { configureStore } from '@reduxjs/toolkit';
import userReducer from './userSlice';

const persistedState = loadState();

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

store.subscribe(() => {
	const state = store.getState();
	saveState(state.user);
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
