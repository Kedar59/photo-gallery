import useFetchPhotos from '../data/useFetchPhotos';
import { useState, useMemo, useCallback } from 'react';
import SearchBar from './SearchBar';
import { useFavorites } from '../data/useFavorites';
import { FavoriteButton } from './FavoriteButton';
import LoadingSpinner from './LoadingSpinner';
export default function Gallery() {
	const { loading, photos, error } = useFetchPhotos();
	const [searchQuery, setSearchQuery] = useState('');
	const { dispatch, isFavorite } = useFavorites();
	// useCallback here ensures the function reference remains stable
	const handleSearch = useCallback((value: string) => {
		setSearchQuery(value);
	}, []);
	const handleToggleFavorite = useCallback(
		(id: string) => {
			dispatch({ type: 'TOGGLE_FAVORITE', payload: id });
		},
		[dispatch],
	);
	const filteredPhotos = useMemo(() => {
		return photos.filter((photo) =>
			photo.author.toLowerCase().includes(searchQuery.toLowerCase()),
		);
	}, [photos, searchQuery]);
	if (loading) return <LoadingSpinner />;
	if (error) return <div>Error: {error}</div>;
	else {
		return (
			<div className='p-4'>
				<SearchBar value={searchQuery} onSearch={handleSearch} />
				<div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 p-4 gap-4'>
					{filteredPhotos.map((photo) => (
						<div key={photo.id} className='mb-4 break-inside-avoid'>
							<img
								src={photo.download_url}
								alt={photo.author}
								className='w-full aspect-3/2 object-cover rounded-lg shadow-md'
							/>
							{/* The Dock: Flexbox with space-between */}
							<div className='flex justify-between items-center mt-2 px-1'>
								<p className='text-sm font-medium text-gray-700 truncate'>
									{photo.author}
								</p>
								<FavoriteButton
									id={photo.id}
									isFavorite={isFavorite(photo.id)}
									onToggle={handleToggleFavorite}
								/>
							</div>
						</div>
					))}
				</div>
			</div>
		);
	}
}
