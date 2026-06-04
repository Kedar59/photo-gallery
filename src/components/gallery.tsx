import useFetchPhotos from '../data/useFetchPhotos';

export default function Gallery() {
	const { isLoading, photos, isError, error } = useFetchPhotos();
	if (isLoading) return <div>Loading...</div>;
	if (isError) return <div>Error: {error}</div>;
	else {
		return (
			<div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 p-4'>
				{photos.map((photo) => (
					<div className='m-2'>
						<img src={photo.download_url} alt={photo.author} />
						<p>
							{photo.id} {photo.author}
						</p>
					</div>
				))}
			</div>
		);
	}
}
