export type Photo = {
	id: string;
	author: string;
	width: number;
	height: number;
	url: string;
	download_url: string;
};

export interface SearchBarProps {
	value: string;
	onSearch: (value: string) => void;
}

export type FavoritesState = Record<string, boolean>;
export type FavoriteAction = { type: 'TOGGLE_FAVORITE'; payload: string }; // payload is photo.id
