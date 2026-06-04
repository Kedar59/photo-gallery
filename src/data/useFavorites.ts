import { useReducer, useCallback } from 'react';
import type { FavoriteAction, FavoritesState } from '../types/gallery';
// 1. Logic lives here
const favoritesReducer = (state: FavoritesState, action: FavoriteAction) => {
	switch (action.type) {
		case 'TOGGLE_FAVORITE': {
			const newState = {
				...state,
				[action.payload]: !state[action.payload],
			};
			localStorage.setItem('favorites', JSON.stringify(newState));
			return newState;
		}

		default:
			return state;
	}
};

export const useFavorites = () => {
	const [favorites, dispatch] = useReducer(favoritesReducer, {}, () => {
		try {
			const saved = localStorage.getItem('favorites');
			return saved ? JSON.parse(saved) : {};
		} catch (e) {
			console.error('Failed to parse favorites from localStorage', e);
			return {};
		}
	});
	const isFavorite = useCallback(
		(photoId: string): boolean => {
			return !!favorites[photoId];
		},
		[favorites],
	);
	return { dispatch, isFavorite };
};
