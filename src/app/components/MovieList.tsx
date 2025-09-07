import MediaCard, { Media } from './MediaCard';

interface MovieListProps {
  movies: Media[];
  mediaType: 'movie' | 'tv';
}

export default function MovieList({ movies, mediaType }: MovieListProps) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
      {movies.map((media) => (
        <MediaCard key={media.id} media={media} mediaType={mediaType} /> 
      ))}
    </div>
  );
}