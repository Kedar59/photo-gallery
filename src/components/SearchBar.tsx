import { useCallback } from 'react';
import type { SearchBarProps } from '../types/gallery';

export default function SearchBar({ value, onSearch }: SearchBarProps) {
	// We memoize the handler to prevent unnecessary re-renders of this component
	const handleChange = useCallback(
		(e: React.ChangeEvent<HTMLInputElement>) => {
			onSearch(e.target.value);
		},
		[onSearch],
	);

	return (
		<div className='mb-8 max-w-md mx-auto'>
			<input
				type='text'
				placeholder='Search by author name...'
				value={value}
				onChange={handleChange}
				className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm transition-all'
			/>
		</div>
	);
}
