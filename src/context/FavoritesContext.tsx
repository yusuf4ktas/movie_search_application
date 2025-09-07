"use client";

import { createContext, useState, useContext, ReactNode, useEffect } from 'react';
import { Media } from '@/app/components/MediaCard';

export interface FavoriteItem {
  media: Media;
  mediaType: 'movie' | 'tv';
}

interface FavoritesContextType {
  favorites: FavoriteItem[];
  addFavorite: (media: Media, mediaType: 'movie' | 'tv') => void;
  removeFavorite: (mediaId: number) => void;
  isFavorite: (mediaId: number) => boolean;
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined);

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useState<FavoriteItem[]>(() => {
    if (typeof window === 'undefined') {
      return [];
    }
    try {
      const item = window.localStorage.getItem('movie-favorites');
      return item ? JSON.parse(item) : [];
    } catch (error) {
      console.error("Failed to parse favorites from localStorage", error);
      return [];
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem('movie-favorites', JSON.stringify(favorites));
    } catch (error) {
      console.error("Failed to save favorites to localStorage", error);
    }
  }, [favorites]);

  const addFavorite = (media: Media, mediaType: 'movie' | 'tv') => {
    setFavorites((prevFavorites) => [...prevFavorites, { media, mediaType }]);
  };

  const removeFavorite = (mediaId: number) => {
    setFavorites((prevFavorites) => prevFavorites.filter((item) => item.media.id !== mediaId));
  };

  const isFavorite = (mediaId: number) => {
    return favorites.some((item) => item.media.id === mediaId);
  };

  const value = {
    favorites,
    addFavorite,
    removeFavorite,
    isFavorite,
  };

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (context === undefined) {
    throw new Error('useFavorites must be used within a FavoritesProvider');
  }
  return context;
}