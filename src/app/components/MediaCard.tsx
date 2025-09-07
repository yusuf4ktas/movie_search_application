"use client";

import Image from 'next/image';
import Link from 'next/link';
import { useFavorites } from '@/context/FavoritesContext';

// Generic type that can represent a movie OR a TV show
export interface Media {
  id: number;
  poster_path: string;
  vote_average: number;
  // Movie-specific
  title?: string;
  release_date?: string;
  // TV-specific
  name?: string;
  first_air_date?: string;
}

interface MediaCardProps {
  media: Media;
  mediaType: 'movie' | 'tv';
}

export default function MediaCard({ media, mediaType }: MediaCardProps) {
  const { addFavorite, removeFavorite, isFavorite } = useFavorites();
  const isFavorited = isFavorite(media.id);

  const imageUrl = media.poster_path
    ? `https://image.tmdb.org/t/p/w500${media.poster_path}`
    : '/placeholder-image.png';

  const title = media.title || media.name

  const dateString = media.release_date || media.first_air_date;

  const formattedDate = (dateStr: string | undefined) => {
    if (!dateStr) return 'N/A';

    return new Date(dateStr).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };
  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isFavorited) {
      removeFavorite(media.id);
    } else {
      addFavorite(media, mediaType);
    }
  };

   return (
    <div className="bg-gray-800 shadow-lg rounded-lg overflow-hidden group relative">
      <Link href={`/${mediaType}/${media.id}`}>
        <div className="relative h-96">
          <Image
            src={imageUrl}
            alt={title || 'Media Poster'}
            fill
            style={{ objectFit: 'cover' }}
          />
        </div>
        <div className="p-4">
          <h3 className="font-bold text-lg text-white truncate">{title}</h3>
          <p className="text-gray-400">{formattedDate(dateString)}</p>
        </div>
      </Link>

      <div className="absolute top-2 left-2 bg-gray-900 bg-opacity-75 text-white text-sm font-bold p-2 rounded-full">
        {media.vote_average.toFixed(1)}
      </div>

      <button
        onClick={handleFavoriteClick}
        className="absolute top-2 right-2 p-2 rounded-full bg-gray-900 bg-opacity-75 text-yellow-400 hover:text-yellow-300 transition-transform duration-200 group-hover:scale-110"
        aria-label="Toggle Favorite"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          className="w-6 h-6"
          fill={isFavorited ? 'currentColor' : 'none'}
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.196-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.783-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
        </svg>
      </button>
    </div>
  );
}