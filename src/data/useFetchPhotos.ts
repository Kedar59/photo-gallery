import { useState, useEffect } from 'react';
import type { Photo } from '../types/gallery';

export default function useFetchPhotos() {
	const [isLoading, setLoading] = useState(false);
	const [photos, setphotos] = useState<Photo[]>([]);
	const [isError, setIsError] = useState<boolean>(false);
	const [error, setError] = useState<string | null>(null);
	const photosUrl = import.meta.env.VITE_PHOTOS_URL;
	useEffect(() => {
		const fetchPhotos = async () => {
			setLoading(true);
			setIsError(false);
			setError(null);
			try {
				const response = await fetch(photosUrl);
				const data: Photo[] = await response.json();
				setphotos(data);
			} catch (error: unknown) {
				setIsError(true);
				setError(
					error instanceof Error
						? error.message
						: 'An unknown error occurred',
				);
				console.error('Error fetching photos:', error);
			} finally {
				setLoading(false);
			}
		};
		fetchPhotos();
	}, [photosUrl]);
	return { isLoading, photos, isError, error };
}
