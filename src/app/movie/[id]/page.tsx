import type { Metadata } from 'next';
import { getMovieDetails, getMovieCredits } from '@/app/services/movieService';
import Image from 'next/image';
import MovieActions from '@/app/components/MovieActions';
import CastList from '@/app/components/CastList';

export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata> {
  const movie = await getMovieDetails(params.id);
  return {
    title: movie?.title || 'Movie Details',
  };
}

export default async function MovieDetailPage({ params }: { params: { id: string } }) {
  const [movie, credits] = await Promise.all([
    getMovieDetails(params.id),
    getMovieCredits(params.id)
  ]);

  if (!movie) {
    return <div>Movie not found.</div>;
  }

  const imageUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : '/placeholder-image.png';

  return (
    <div className="container mx-auto p-4 md:p-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-1">
          <Image
            src={imageUrl}
            alt={movie.title}
            width={500}
            height={750}
            className="rounded-lg shadow-lg"
          />
        </div>
        <div className="md:col-span-2">
          <h1 className="text-4xl font-bold mb-2">{movie.title}</h1>
          <p className="text-gray-400 mb-4">{movie.tagline}</p>
          <MovieActions media={movie} mediaType="movie" />
          <h2 className="text-2xl font-semibold mb-2">Overview</h2>
          <p className="text-gray-300 mb-8">{movie.overview}</p>
          {credits?.cast && <CastList cast={credits.cast} />}
        </div>
      </div>
    </div>
  );
}
