"use client";

import { useState, useEffect } from 'react';
import { searchMulti } from '../services/movieService';
import { Media } from './MediaCard';
import Link from 'next/link';

interface MultiSearchResult extends Media {
  media_type: 'movie' | 'tv' | 'person';
}

export default function SearchBanner() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Media[]>([]);

  useEffect(() => {
    if (query.length < 3) {
      setResults([]);
      return;
    }

    const timer = setTimeout(() => {
      searchMulti(query)
        .then(data => {
          if (data && data.results) {
            const filteredResults = data.results.filter(
              (item: MultiSearchResult) => 
                (item.media_type === 'movie' || item.media_type === 'tv') && item.poster_path
            );
            setResults(filteredResults);
          }
        })
        .catch(error => {
          console.error("Failed to search:", error);
          setResults([]);
        });
    }, 500);

    return () => clearTimeout(timer);
  }, [query]);

  return (
    <section className="text-white bg-cover bg-center" 
   style={{
     backgroundImage: `linear-gradient(rgba(3, 7, 18, 0.7), rgba(3, 7, 18, 0.7)), url('/background_image.jpg')`,
   }}
 >
      <div className="container mx-auto px-4 py-24 flex flex-col items-center justify-center text-center">
        <div className="max-w-3xl w-full">
          <h1 className="text-5xl md:text-6xl font-bold">Welcome.</h1>
          <h2 className="text-2xl md:text-3xl mt-2 mb-8">
            Millions of movies, TV shows and people to discover. Explore now.
          </h2>
        </div>
        
        <div className="relative w-full max-w-3xl">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full p-4 pl-5 rounded-full text-white bg-gray-800 bg-opacity-75 placeholder-gray-400 border border-transparent focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            placeholder="Search for a movie, tv show, person..."
          />
          <button
            type="submit"
            className="absolute right-0 top-0 h-full bg-blue-600 text-white font-bold px-8 rounded-full hover:bg-blue-500 transition-colors"
          >
            Search
          </button>

          {results.length > 0 && (
            <ul className="absolute top-full mt-2 w-full bg-gray-800 text-left rounded-lg shadow-lg z-10 overflow-hidden">
              {results.slice(0, 7).map((item) => {
                const title = item.title || item.name;
                const mediaType = item.title ? 'movie' : 'tv';

                return (
                  <li key={item.id} className="border-b border-gray-700 last:border-b-0">
                    <Link 
                      href={`/${mediaType}/${item.id}`} 
                      className="block p-4 hover:bg-gray-700 transition-colors"
                      onClick={() => { setQuery(''); setResults([]); }}
                    >
                      {title}
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
