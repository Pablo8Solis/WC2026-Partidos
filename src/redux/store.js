import { configureStore } from '@reduxjs/toolkit';
import favoritesReducer from './favoritesSlice';
import { worldCupApi } from './apiSlice';

export const store = configureStore({
  reducer: {
    favorites: favoritesReducer,
    [worldCupApi.reducerPath]: worldCupApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(worldCupApi.middleware),
});
