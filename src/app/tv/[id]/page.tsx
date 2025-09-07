import type { Metadata } from 'next';
import { getTvShowDetails, getTvShowCredits } from '@/app/services/movieService';
import Image from 'next/image';
import MovieActions from '@/app/components/MovieActions';
import CastList from '@/app/components/CastList'; 

type Props = {
  params: { id: string };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const tvShow = await getTvShowDetails(params.id);
  return {
    title: tvShow?.name || 'TV Show Details',
  };
}

export default async function TvShowDetailPage({ params }: Props) {
  const [tvShow, credits] = await Promise.all([
    getTvShowDetails(params.id),
    getTvShowCredits(params.id)
  ]);

  if (!tvShow) {
    return <div>TV Show not found.</div>;
  }

  const imageUrl = tvShow.poster_path 
    ? `https://image.tmdb.org/t/p/w500${tvShow.poster_path}`
    : '/placeholder-image.png';

  const title = tvShow.name; 

  return (
    <div className="container mx-auto p-4 md:p-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-1">
          <Image
            src={imageUrl}
            alt={title}
            width={500}
            height={750}
            className="rounded-lg shadow-lg"
          />
        </div>
        <div className="md:col-span-2">
          <h1 className="text-4xl font-bold mb-2">{title}</h1>
          <p className="text-gray-400 mb-4">{tvShow.tagline}</p>

          <MovieActions media={tvShow} mediaType="tv" />
          <h2 className="text-2xl font-semibold mb-2">Overview</h2>
          <p className="text-gray-300 mb-8">{tvShow.overview}</p>

          {credits?.cast && <CastList cast={credits.cast} />}
        </div>
      </div>
    </div>
  );
}