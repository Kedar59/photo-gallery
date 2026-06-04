import useFetchPhotos from '../data/useFetchPhotos';
import { useState, useMemo, useCallback } from 'react';
import SearchBar from './SearchBar';
import { useFavorites } from '../data/useFavorites';

export default function Gallery() {
	const { isLoading, photos, isError, error } = useFetchPhotos();
	const [searchQuery, setSearchQuery] = useState('');
	const { dispatch, isFavorite } = useFavorites();
	// useCallback here ensures the function reference remains stable
	const handleSearch = useCallback((value: string) => {
		setSearchQuery(value);
	}, []);
	const filteredPhotos = useMemo(() => {
		return photos.filter((photo) =>
			photo.author.toLowerCase().includes(searchQuery.toLowerCase()),
		);
	}, [photos, searchQuery]);
	if (isLoading) return <div>Loading...</div>;
	if (isError) return <div>Error: {error}</div>;
	else {
		return (
			<div className='p-4'>
				<SearchBar value={searchQuery} onSearch={handleSearch} />
				<div className='columns-1 sm:columns-2 lg:columns-4 gap-4'>
					{filteredPhotos.map((photo) => (
						<div key={photo.id} className='mb-4 break-inside-avoid'>
							<img
								src={photo.download_url}
								alt={photo.author}
								className='w-full rounded-lg shadow-md'
							/>
							{/* The Dock: Flexbox with space-between */}
							<div className='flex justify-between items-center mt-2 px-1'>
								<p className='text-sm font-medium text-gray-700 truncate'>
									{photo.author}
								</p>

								<button
									onClick={() =>
										dispatch({
											type: 'TOGGLE_FAVORITE',
											payload: photo.id,
										})
									}
									className='focus:outline-none transition-transform active:scale-90'
								>
									{isFavorite(photo.id) ? (
										/* Filled Heart (isFavorite is true) */
										<svg
											xmlns='http://www.w3.org/2000/svg'
											viewBox='0 0 24 24'
											fill='currentColor'
											className='size-6 text-red-500'
										>
											<path d='m11.645 20.91-.007-.003-.022-.012a15.247 15.247 0 0 1-.383-.218 25.18 25.18 0 0 1-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0 1 12 5.052 5.5 5.5 0 0 1 16.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 0 1-4.244 3.17 15.247 15.247 0 0 1-.383.219l-.022.012-.007.004-.003.001a.752.752 0 0 1-.704 0l-.003-.001Z' />
										</svg>
									) : (
										/* Outline Heart (isFavorite is false) */
										<svg
											xmlns='http://www.w3.org/2000/svg'
											fill='none'
											viewBox='0 0 24 24'
											strokeWidth={1.5}
											stroke='currentColor'
											className='size-6 text-gray-400'
										>
											<path
												strokeLinecap='round'
												strokeLinejoin='round'
												d='M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z'
											/>
										</svg>
									)}
								</button>
							</div>
						</div>
					))}
				</div>
			</div>
		);
	}
}
