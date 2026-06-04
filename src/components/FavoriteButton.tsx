import { memo } from 'react';
import FilledHeart from './FilledHeart';
import OutlinedHeart from './OutlinedHeart';

export const FavoriteButton = memo(
	({
		id,
		isFavorite,
		onToggle,
	}: {
		id: string;
		isFavorite: boolean;
		onToggle: (id: string) => void;
	}) => {
		return (
			<button
				onClick={() => onToggle(id)}
				className='focus:outline-none transition-transform active:scale-90'
				aria-label='Toggle favorite'
			>
				{isFavorite ? <FilledHeart /> : <OutlinedHeart />}
			</button>
		);
	},
);
