"use client";

import { useFavorites } from "@/context/FavoritesContext";
import MediaCard from "../components/MediaCard";

export default function FavoritesPage() {
  const { favorites } = useFavorites();

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">My Favorites</h1>
      {favorites.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {favorites.map((item) => (
            <MediaCard
              key={item.media.id}
              media={item.media}
              mediaType={item.mediaType}
            />
          ))}
        </div>
      ) : (
        <p className="text-gray-400">You have not added any favorites yet.</p>
      )}
    </div>
  );
}