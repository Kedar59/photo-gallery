import { useReducer, useEffect, useCallback } from 'react';
import type { FavoriteAction, FavoritesState } from '../types/gallery';
// 1. Logic lives here
const favoritesReducer = (state: FavoritesState, action: FavoriteAction) => {
	switch (action.type) {
		case 'TOGGLE_FAVORITE':
			return { ...state, [action.payload]: !state[action.payload] };
		default:
			return state;
	}
};

export const useFavorites = () => {
	const [favorites, dispatch] = useReducer(favoritesReducer, {}, () => {
		const saved = localStorage.getItem('favorites');
		return saved ? JSON.parse(saved) : {};
	});

	useEffect(() => {
		localStorage.setItem('favorites', JSON.stringify(favorites));
	}, [favorites]);
	// Export the helper function using useCallback to keep it stable
	const isFavorite = useCallback(
		(photoId: string): boolean => {
			return !!favorites[photoId];
		},
		[favorites],
	);
	return { dispatch, isFavorite };
};
