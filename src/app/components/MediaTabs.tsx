"use client";

import { useState, useEffect } from 'react';
import MovieList from './MovieList';
import { discoverMedia } from '../services/movieService';
import { Media } from './MediaCard';

const sortOptions = [
  { value: 'popularity.desc', label: 'Popularity Descending' },
  { value: 'vote_average.desc', label: 'Rating Descending' },
  { value: 'release_date.desc', label: 'Release Date Descending' },
];

export default function MediaTabs() {
  const [mediaType, setMediaType] = useState<'movie' | 'tv'>('movie');
  const [sortBy, setSortBy] = useState(sortOptions[0].value);
  const [media, setMedia] = useState<Media[]>([]);

  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    const fetchData = async () => {
      const data = await discoverMedia(mediaType, sortBy, currentPage);
      if (data) {
        setMedia(data.results);
        setTotalPages(data.totalPages);
      }
    };

    fetchData();
    window.scrollTo(0, 0);
  }, [mediaType, sortBy, currentPage]);

  const handleNextPage = () => {
    setCurrentPage((prevPage) => Math.min(prevPage + 1, totalPages));
  };

  const handlePrevPage = () => {
    setCurrentPage((prevPage) => Math.max(prevPage - 1, 1));
  };


  return (
    <section className="container mx-auto px-4 py-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-6 mb-6">
        <h2 className="text-3xl font-bold text-white mb-4 sm:mb-0">Discover</h2>
        <div className="flex items-center space-x-4">
          <div className="border-2 border-blue-500 rounded-full">
            <button
              onClick={() => setMediaType('movie')}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-colors duration-200 ${mediaType === 'movie' ? 'bg-blue-500 text-white' : 'text-white'}`}
            >
              Movies
            </button>
            <button
              onClick={() => setMediaType('tv')}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-colors duration-200 ${mediaType === 'tv' ? 'bg-blue-500 text-white' : 'text-white'}`}
            >
              TV Shows
            </button>
          </div>

          <select
            id="sort-by"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-gray-800 border-2 border-gray-700 text-white rounded-full p-2 text-sm font-semibold focus:outline-none focus:border-blue-500"
          >
            {sortOptions.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <MovieList movies={media} mediaType={mediaType} />

          <div className="flex justify-center items-center gap-4 mt-8 text-white">
            <button
              onClick={handlePrevPage}
              disabled={currentPage === 1}
              className="flex items-center justify-center gap-2 px-4 py-2 bg-gray-800 rounded-lg shadow-md hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-500"
              aria-label="Go to previous page"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
              </svg>
              <span>Previous</span>
            </button>
            
            <span className="text-lg font-bold text-gray-300 px-4 py-2 bg-gray-900 rounded-lg shadow-inner">
              {currentPage}
            </span>
            
            <button
              onClick={handleNextPage}
              disabled={currentPage === totalPages}
              className="flex items-center justify-center gap-2 px-4 py-2 bg-gray-800 rounded-lg shadow-md hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-500"
              aria-label="Go to next page"
            >
              <span>Next</span>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
              </svg>
            </button>
          </div>
    </section>
  );
}